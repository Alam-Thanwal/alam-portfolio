const Experience = require("../models/Experience");

const getExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find().sort({
      order: 1,
      startDate: -1,
      createdAt: -1,
    });

    res.json(experiences);
  } catch (error) {
    console.error("Get experiences error:", error);

    res.status(500).json({
      message: "Failed to fetch experiences",
    });
  }
};

const createExperience = async (req, res) => {
  try {
    const {
      role,
      company,
      location,
      startDate,
      endDate,
      current,
      description,
      technologies,
      order,
    } = req.body;

    if (
      !role ||
      !company ||
      !startDate ||
      !description
    ) {
      return res.status(400).json({
        message:
          "Role, company, start date and description are required.",
      });
    }

    let parsedTechnologies = [];

    if (technologies) {
      try {
        parsedTechnologies = JSON.parse(
          technologies
        );
      } catch {
        parsedTechnologies = technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
    }

    const experience = await Experience.create({
      role: role.trim(),
      company: company.trim(),
      location: location?.trim() || "",
      startDate: startDate.trim(),
      endDate: endDate?.trim() || "",
      current:
        current === "true" || current === true,
      description: description.trim(),
      technologies: parsedTechnologies,
      order: Number(order) || 0,
    });

    res.status(201).json(experience);
  } catch (error) {
    console.error(
      "Create experience error:",
      error
    );

    res.status(500).json({
      message: "Failed to create experience",
      error: error.message,
    });
  }
};

const updateExperience = async (req, res) => {
  try {
    const experience =
      await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        message: "Experience not found",
      });
    }

    const {
      role,
      company,
      location,
      startDate,
      endDate,
      current,
      description,
      technologies,
      order,
    } = req.body;

    if (role !== undefined) {
      experience.role = role.trim();
    }

    if (company !== undefined) {
      experience.company = company.trim();
    }

    if (location !== undefined) {
      experience.location = location.trim();
    }

    if (startDate !== undefined) {
      experience.startDate = startDate.trim();
    }

    if (endDate !== undefined) {
      experience.endDate = endDate.trim();
    }

    if (current !== undefined) {
      experience.current =
        current === "true" || current === true;
    }

    if (description !== undefined) {
      experience.description =
        description.trim();
    }

    if (technologies !== undefined) {
      try {
        experience.technologies =
          JSON.parse(technologies);
      } catch {
        experience.technologies =
          technologies
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
      }
    }

    if (order !== undefined) {
      experience.order =
        Number(order) || 0;
    }

    await experience.save();

    res.json(experience);
  } catch (error) {
    console.error(
      "Update experience error:",
      error
    );

    res.status(500).json({
      message: "Failed to update experience",
      error: error.message,
    });
  }
};

const deleteExperience = async (req, res) => {
  try {
    const experience =
      await Experience.findById(req.params.id);

    if (!experience) {
      return res.status(404).json({
        message: "Experience not found",
      });
    }

    await experience.deleteOne();

    res.json({
      message:
        "Experience deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete experience error:",
      error
    );

    res.status(500).json({
      message: "Failed to delete experience",
    });
  }
};

module.exports = {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
};