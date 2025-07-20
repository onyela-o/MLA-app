const SCOPE = "activity profile settings sleep";
const FITBIT_AUTH_BASE_URL = "https://www.fitbit.com/oauth2/authorize";
const FITBIT_API_BASE_URL = "https://api.fitbit.com";
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI;

module.exports = {
  SCOPE,
  FITBIT_AUTH_BASE_URL,
  FITBIT_API_BASE_URL,
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI,
};
