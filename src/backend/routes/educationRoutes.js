const express = require("express");

const {
  getEducations,
  createEducation,
  updateEducation,
  deleteEducation,
} = require("../controllers/educationController");

const protectAdmin = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getEducations);

router.post("/", protectAdmin, createEducation);

router.put("/:id", protectAdmin, updateEducation);

router.delete("/:id", protectAdmin, deleteEducation);

module.exports = router;