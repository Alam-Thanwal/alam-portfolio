
const express = require("express");
const protectAdmin = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protectAdmin, (req, res) => {
  res.status(200).json({
    message: "Welcome to the private admin area!",
    admin: req.admin,
  });
});

module.exports = router;
