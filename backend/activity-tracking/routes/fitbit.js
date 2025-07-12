const express = require("express");
const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Fitbit API is connected 🎉");
});

module.exports = router;
