const express = require("express");
const querystring = require("querystring");
const crypto = require("crypto");
const axios = require("axios");
const {
  getAfterDate,
  getLast7DaysRange,
  parseGoalsData,
  summariseDailyActivity,
  summariseWeeklyActivity,
} = require("./fitbit-utils");
const {
  SCOPE,
  FITBIT_AUTH_BASE_URL,
  FITBIT_API_BASE_URL,
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI,
} = require("./fitbit-consts");

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Fitbit API is connected 🎉");
});

// Utility to base64url-encode a buffer
const base64urlEncode = (buffer) => {
  return buffer.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

// Generate code verifier and challenge
const generatePKCE = () => {
  const codeVerifier = base64urlEncode(crypto.randomBytes(32));
  const hash = crypto.createHash("sha256").update(codeVerifier).digest();
  const codeChallenge = base64urlEncode(hash);

  return { codeVerifier, codeChallenge };
};

// Store verifiers in memory
const verifierStore = {}; // { state: codeVerifier }

router.get("/connect", (req, res) => {
  const { codeVerifier, codeChallenge } = generatePKCE();
  const state = crypto.randomBytes(16).toString("hex");
  verifierStore[state] = codeVerifier;

  const authUrl = `${FITBIT_AUTH_BASE_URL}?${querystring.stringify({
    response_type: "code",
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    scope: SCOPE,
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  })}`;
  console.log(authUrl);

  res.redirect(authUrl);
});

router.post("/token", async (req, res) => {
  const { code, state } = req.body;
  console.log(verifierStore);
  const codeVerifier = verifierStore[state];

  delete verifierStore[state];

  if (!codeVerifier) {
    return res.status(400).json({ error: "Invalid or expired state" });
  }

  try {
    const response = await axios.post(
      `${FITBIT_API_BASE_URL}/oauth2/token`,
      new URLSearchParams({
        client_id: CLIENT_ID,
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
        code_verifier: codeVerifier,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: "Basic " + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64"),
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error("❌ Token exchange failed:", err.response?.data || err.message);
    res.status(500).json({ error: "Failed to exchange token" });
  }
});

router.get("/sleep", async (req, res) => {
  const { user_id } = req.query;
  const accessToken = req.headers.authorization?.split(" ")[1];

  const afterDate = getAfterDate();

  try {
    const sleepResponse = await axios.get(
      `${FITBIT_API_BASE_URL}/1.2/user/${user_id}/sleep/list.json`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        params: {
          afterDate,
          sort: "asc",
          offset: 0,
          limit: 7,
        },
      }
    );
    // Return just duration and dateOfSleep and startTime, endTime
    const parsedSleepData =
      Array.isArray(sleepResponse.data.sleep) && sleepResponse.data.sleep.length
        ? sleepResponse.data.sleep.map((entry) => ({
            dateOfSleep: entry.dateOfSleep,
            duration: entry.duration,
            startTime: entry.startTime,
            endTime: entry.endTime,
          }))
        : [];

    res.json(parsedSleepData);
  } catch (err) {
    console.error("Fitbit sleep fetch failed:", err.response?.data || err.message);
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

router.get("/goals", async (req, res) => {
  const { user_id } = req.query;
  const accessToken = req.headers.authorization?.split(" ")[1];
  try {
    const goalsResponse = await axios.get(
      `${FITBIT_API_BASE_URL}/1/user/${user_id}/activities/goals/daily.json`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const parsedGoalsData = parseGoalsData(goalsResponse.data.goals);
    res.json(parsedGoalsData);
  } catch (err) {
    console.error("Fitbit goals fetch failed:", err.response?.data || err.message);
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

router.get("/activity", async (req, res) => {
  const { user_id } = req.query;
  const accessToken = req.headers.authorization?.split(" ")[1];

  const { startDate, endDate } = getLast7DaysRange();

  try {
    const [stepsRes, floorsRes, fairlyActiveRes, veryActiveRes] = await Promise.all([
      axios.get(
        `${FITBIT_API_BASE_URL}/1/user/${user_id}/activities/steps/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
      axios.get(
        `${FITBIT_API_BASE_URL}/1/user/${user_id}/activities/floors/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
      axios.get(
        `${FITBIT_API_BASE_URL}/1/user/${user_id}/activities/minutesFairlyActive/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
      axios.get(
        `${FITBIT_API_BASE_URL}/1/user/${user_id}/activities/minutesVeryActive/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
    ]);

    const fairly = fairlyActiveRes.data["activities-minutesFairlyActive"];
    const very = veryActiveRes.data["activities-minutesVeryActive"];

    // Combine fairly + very active minutes per day
    const activeMinutes = fairly.map((entry, i) => ({
      dateTime: entry.dateTime,
      value: String(parseInt(entry.value || "0", 10) + parseInt(very[i]?.value || "0", 10)),
    }));

    const weeklyActivity = summariseWeeklyActivity({
      steps: stepsRes.data["activities-steps"],
      floors: floorsRes.data["activities-floors"],
      activeMinutes,
    });

    const dailySummary = summariseDailyActivity(
      stepsRes.data["activities-steps"],
      floorsRes.data["activities-floors"],
      activeMinutes
    );

    res.json({
      weeklySummary: { ...weeklyActivity, startDate, endDate },
      dailySummary,
    });
  } catch (err) {
    console.error("Error fetching weekly activity:", err.response?.data || err.message);
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

module.exports = router;
