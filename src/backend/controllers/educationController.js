const Education = require("../models/Education");

const getEducations = async (req, res) => {
  try {
    const educations = await Education.find().sort({
      order: 1,
      startYear: -1,
      createdAt: -1,
    });

    res.json(educations);
  } catch (error) {
    console.error("Get education error:", error);
    res.status(500).json({
      message: "Failed to fetch education",
    });
  }
};

const createEducation = async (req, res) => {
  try {
    const {
      degree,
      institution,
      location,
      startYear,
      endYear,
      current,
      description,
      order,
    } = req.body;

    if (!degree || !institution || !startYear) {
      return res.status(400).json({
        message: "Degree, institution and start year are required",
      });
    }

    const education = await Education.create({
      degree,
      institution,
      location,
      startYear,
      endYear: current ? "" : endYear,
      current: current === true || current === "true",
      description,
      order: Number(order) || 0,
    });

    res.status(201).json(education);
  } catch (error) {
    console.error("Create education error:", error);
    res.status(500).json({
      message: "Failed to create education",
    });
  }
};

const updateEducation = async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);

    if (!education) {
      return res.status(404).json({
        message: "Education not found",
      });
    }

    const {
      degree,
      institution,
      location,
      startYear,
      endYear,
      current,
      description,
      order,
    } = req.body;

    education.degree = degree;
    education.institution = institution;
    education.location = location;
    education.startYear = startYear;
    education.current =
      current === true || current === "true";
    education.endYear = education.current ? "" : endYear;
    education.description = description;
    education.order = Number(order) || 0;

    await education.save();

    res.json(education);
  } catch (error) {
    console.error("Update education error:", error);
    res.status(500).json({
      message: "Failed to update education",
    });
  }
};

const deleteEducation = async (req, res) => {
  try {
    const education = await Education.findByIdAndDelete(
      req.params.id
    );

    if (!education) {
      return res.status(404).json({
        message: "Education not found",
      });
    }

    res.json({
      message: "Education deleted successfully",
    });
  } catch (error) {
    console.error("Delete education error:", error);
    res.status(500).json({
      message: "Failed to delete education",
    });
  }
};

module.exports = {
  getEducations,
  createEducation,
  updateEducation,
  deleteEducation,
};