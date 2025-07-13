const express = require("express");
const querystring = require("querystring");
const crypto = require("crypto");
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
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  })}`;
  console.log(authUrl);

  res.redirect(authUrl);
});

module.exports = router;
