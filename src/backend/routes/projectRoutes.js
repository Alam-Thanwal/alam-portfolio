const express = require("express");

const {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

const protectAdmin = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

router.get("/", getProjects);

router.post(
  "/",
  protectAdmin,
  upload.single("image"),
  createProject
);

router.put(
  "/:id",
  protectAdmin,
  upload.single("image"),
  updateProject
);

router.delete(
  "/:id",
  protectAdmin,
  deleteProject
);

module.exports = router;