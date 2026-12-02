const Project = require("../models/Project");
const cloudinary = require("../config/cloudinary");

const uploadImageToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "alam-portfolio/projects",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
};

const deleteImageFromCloudinary = async (publicId) => {
  if (!publicId) {
    return;
  }

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error(
      "Cloudinary image delete failed:",
      error.message
    );
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({
      order: 1,
      createdAt: -1,
    });

    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch projects",
    });
  }
};

const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      techStack,
      liveUrl,
      githubUrl,
      featured,
      order,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Project title and description are required.",
      });
    }

    let image = "";
    let imagePublicId = "";

    if (req.file) {
      const uploadedImage = await uploadImageToCloudinary(
        req.file.buffer
      );

      image = uploadedImage.secure_url;
      imagePublicId = uploadedImage.public_id;
    }

    let parsedTechStack = [];

    if (techStack) {
      try {
        parsedTechStack = JSON.parse(techStack);
      } catch {
        parsedTechStack = techStack
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
    }

    const project = await Project.create({
      title: title.trim(),
      description: description.trim(),
      techStack: parsedTechStack,
      image,
      imagePublicId,
      liveUrl: liveUrl?.trim() || "",
      githubUrl: githubUrl?.trim() || "",
      featured: featured === "true" || featured === true,
      order: Number(order) || 0,
    });

    res.status(201).json(project);
  } catch (error) {
    console.error("Create project error:", error);

    res.status(500).json({
      message: "Failed to create project",
      error: error.message,
    });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const {
      title,
      description,
      techStack,
      liveUrl,
      githubUrl,
      featured,
      order,
    } = req.body;

    if (title !== undefined) {
      project.title = title.trim();
    }

    if (description !== undefined) {
      project.description = description.trim();
    }

    if (techStack !== undefined) {
      try {
        project.techStack = JSON.parse(techStack);
      } catch {
        project.techStack = techStack
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }
    }

    if (liveUrl !== undefined) {
      project.liveUrl = liveUrl.trim();
    }

    if (githubUrl !== undefined) {
      project.githubUrl = githubUrl.trim();
    }

    if (featured !== undefined) {
      project.featured =
        featured === "true" || featured === true;
    }

    if (order !== undefined) {
      project.order = Number(order) || 0;
    }

    if (req.file) {
      const oldImagePublicId = project.imagePublicId;

      const uploadedImage = await uploadImageToCloudinary(
        req.file.buffer
      );

      project.image = uploadedImage.secure_url;
      project.imagePublicId = uploadedImage.public_id;

      if (oldImagePublicId) {
        await deleteImageFromCloudinary(
          oldImagePublicId
        );
      }
    }

    await project.save();

    res.json(project);
  } catch (error) {
    console.error("Update project error:", error);

    res.status(500).json({
      message: "Failed to update project",
      error: error.message,
    });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    if (project.imagePublicId) {
      await deleteImageFromCloudinary(
        project.imagePublicId
      );
    }

    await project.deleteOne();

    res.json({
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Delete project error:", error);

    res.status(500).json({
      message: "Failed to delete project",
    });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};