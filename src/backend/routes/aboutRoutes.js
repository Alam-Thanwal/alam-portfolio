const express = require("express");

const {
  getAbout,
  updateAbout,
  uploadAboutImage,
} = require("../controllers/aboutController");

const protectAdmin = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", getAbout);

router.put("/", protectAdmin, updateAbout);

router.post(
  "/upload-image",
  protectAdmin,
  upload.single("image"),
  uploadAboutImage
);

module.exports = router;