const express = require("express");
const querystring = require("querystring");
const crypto = require("crypto");
const axios = require("axios");
const { format } = require("date-fns");

const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Fitbit API is connected 🎉");
});

// Utility to base64url-encode a buffer
function base64urlEncode(buffer) {
  return buffer.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// Generate code verifier and challenge
function generatePKCE() {
  const codeVerifier = base64urlEncode(crypto.randomBytes(32));
  const hash = crypto.createHash("sha256").update(codeVerifier).digest();
  const codeChallenge = base64urlEncode(hash);

  return { codeVerifier, codeChallenge };
}

// Store verifiers in memory
const verifierStore = {}; // { state: codeVerifier }

router.get("/connect", (req, res) => {
  const { codeVerifier, codeChallenge } = generatePKCE();
  const state = crypto.randomBytes(16).toString("hex");
  verifierStore[state] = codeVerifier;

  const scope = "activity profile settings sleep";
  const authUrl = `https://www.fitbit.com/oauth2/authorize?${querystring.stringify({
    response_type: "code",
    client_id: process.env.CLIENT_ID,
    redirect_uri: process.env.REDIRECT_URI,
    scope,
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
      "https://api.fitbit.com/oauth2/token",
      new URLSearchParams({
        client_id: process.env.CLIENT_ID,
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.REDIRECT_URI,
        code_verifier: codeVerifier,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization:
            "Basic " +
            Buffer.from(`${process.env.CLIENT_ID}:${process.env.CLIENT_SECRET}`).toString("base64"),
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

  const today = new Date();
  today.setHours(0, 0, 0, 0); // reset time to midnight start of today

  // Get yesterday date as the end of the range
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  // Get 7 days before yesterday as afterDate
  const sevenDaysBeforeYesterday = new Date(yesterday);
  sevenDaysBeforeYesterday.setDate(yesterday.getDate() - 7);

  const afterDate = sevenDaysBeforeYesterday.toISOString().slice(0, 10);

  try {
    const sleepResponse = await axios.get(
      `https://api.fitbit.com/1.2/user/${user_id}/sleep/list.json`,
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
    res.json(sleepResponse.data.sleep);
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
      `https://api.fitbit.com/1/user/-/activities/goals/daily.json`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    res.json(goalsResponse.data);
  } catch (err) {
    console.error("Fitbit goals fetch failed:", err.response?.data || err.message);
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

const getTodayActivityValue = (data) => {
  const todayStr = format(new Date(), "yyyy-MM-dd");
  const item = data.find((entry) => entry.dateTime === todayStr);
  if (!item) return null; // not found → null
  const value = Number(item.value);
  return isNaN(value) ? null : value; // if value is 0 or any number, return it as is
};

const summariseDailyActivity = (steps, floors, activeMinutes) => {
  return {
    steps: getTodayActivityValue(steps),
    floors: getTodayActivityValue(floors),
    activeMinutes: getTodayActivityValue(activeMinutes),
  };
};

const calculateAverages = (weeklyData) => {
  if (!weeklyData || weeklyData.length === 0) return null;
  const total = weeklyData?.reduce((total, day) => {
    total += day.value;
    return total;
  }, 0);
  return Math.round(total / weeklyData.length);
};

const summariseWeeklyActivity = (activityData) => {
  const { steps, floors, activeMinutes } = activityData;
  const weeklySteps = calculateAverages(steps);
  const weeklyFloors = calculateAverages(floors);
  const weeklyActiveMinutes = calculateAverages(activeMinutes);
  return {
    steps: weeklySteps,
    floors: weeklyFloors,
    activeMinutes: weeklyActiveMinutes,
  };
};

router.get("/weekly-activity", async (req, res) => {
  const accessToken = req.headers.authorization?.split(" ")[1];

  // Calculate dates for last 7 days
  const today = new Date();
  const endDate = today.toISOString().slice(0, 10); // YYYY-MM-DD for today

  const startDateObj = new Date(today);
  startDateObj.setDate(today.getDate() - 6); // last 7 days includes today + 6 days before
  const startDate = startDateObj.toISOString().slice(0, 10);

  try {
    const [stepsRes, floorsRes, fairlyActiveRes, veryActiveRes] = await Promise.all([
      axios.get(
        `https://api.fitbit.com/1/user/-/activities/steps/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
      axios.get(
        `https://api.fitbit.com/1/user/-/activities/floors/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
      axios.get(
        `https://api.fitbit.com/1/user/-/activities/minutesFairlyActive/date/${startDate}/${endDate}.json`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      ),
      axios.get(
        `https://api.fitbit.com/1/user/-/activities/minutesVeryActive/date/${startDate}/${endDate}.json`,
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
