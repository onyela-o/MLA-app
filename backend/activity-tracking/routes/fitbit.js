const express = require("express");
const querystring = require("querystring");
const crypto = require("crypto");
const axios = require("axios");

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

  const scope =
    "activity irregular_rhythm_notifications location profile respiratory_rate settings sleep social temperature";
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

  try {
    const fitbitRes = await axios.get(
      `https://api.fitbit.com/1.2/user/${user_id}/sleep/list.json?afterDate=2020-05-01&sort=asc&offset=0&limit=1`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );
    res.json(fitbitRes.data);
  } catch (err) {
    console.error("Fitbit sleep fetch failed:", err.response?.data || err.message);
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

module.exports = router;
