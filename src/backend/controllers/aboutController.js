const About = require("../models/About");
const cloudinary = require("../config/cloudinary");

const getAbout = async (req, res) => {
  try {
    let about = await About.findOne();

    if (!about) {
      about = await About.create({
        intro: "WHO I AM",
        title: "I Turn Ideas Into Useful Web Experiences.",
        description: "",
        paragraph: "",
        role: "",
        location: "",
        availability: "",
        resumeUrl: "",
        image: "",
        stats: [
          {
            value: "5+",
            label: "Full Stack Projects",
          },
          {
            value: "MERN",
            label: "Current Focus",
          },
          {
            value: "JS",
            label: "Primary Language",
          },
        ],
      });
    }

    res.status(200).json(about);
  } catch (error) {
    console.error("Get About Error:", error);

    res.status(500).json({
      message: "Failed to fetch about information.",
    });
  }
};

const updateAbout = async (req, res) => {
  try {
    const {
      intro,
      title,
      description,
      paragraph,
      role,
      location,
      availability,
      resumeUrl,
      image,
      stats,
    } = req.body;

    let about = await About.findOne();

    if (!about) {
      about = new About();
    }

    about.intro = intro || "";
    about.title = title || "";
    about.description = description || "";
    about.paragraph = paragraph || "";
    about.role = role || "";
    about.location = location || "";
    about.availability = availability || "";
    about.resumeUrl = resumeUrl || "";
    about.image = image || "";

    about.stats = Array.isArray(stats) ? stats : [];

    const updatedAbout = await about.save();

    res.status(200).json(updatedAbout);
  } catch (error) {
    console.error("Update About Error:", error);

    res.status(500).json({
      message: "Failed to update about information.",
    });
  }
};

const uploadAboutImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select an image.",
      });
    }

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "portfolio/about",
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

      uploadStream.end(req.file.buffer);
    });

    res.status(200).json({
      message: "Image uploaded successfully.",
      imageUrl: result.secure_url,
    });
  } catch (error) {
    console.error("About Image Upload Error:", error);

    res.status(500).json({
      message: "Failed to upload image.",
    });
  }
};

module.exports = {
  getAbout,
  updateAbout,
  uploadAboutImage,
};