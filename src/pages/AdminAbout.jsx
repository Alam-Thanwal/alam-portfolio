
import { useEffect, useState } from "react";
import {
  Upload,
  Image as ImageIcon,
  Save,
  LoaderCircle,
} from "lucide-react";

import API from "../api";
import "./AdminAbout.css";

const defaultStats = [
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
];

function AdminAbout() {
  const [formData, setFormData] = useState({
    intro: "WHO I AM",
    title: "I Turn Ideas Into Useful Web Experiences.",
    description: "",
    paragraph: "",
    role: "",
    location: "",
    availability: "",
    resumeUrl: "",
    image: "",
    stats: defaultStats,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  /* =========================
     FETCH ABOUT
  ========================= */

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/about");

      const data = response.data?.about || response.data;

      setFormData({
        intro: data.intro || "WHO I AM",
        title: data.title || "",
        description: data.description || "",
        paragraph: data.paragraph || "",
        role: data.role || "",
        location: data.location || "",
        availability: data.availability || "",
        resumeUrl: data.resumeUrl || "",
        image: data.image || "",
        stats:
          Array.isArray(data.stats) && data.stats.length > 0
            ? data.stats
            : defaultStats,
      });

      if (data.image) {
        setImagePreview(data.image);
      }
    } catch (err) {
      console.error("Failed to fetch about:", err);
      setError("Failed to load About information.");
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     HANDLE INPUT CHANGE
  ========================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================
     HANDLE STAT CHANGE
  ========================= */

  const handleStatChange = (index, field, value) => {
    setFormData((prev) => {
      const updatedStats = [...prev.stats];

      updatedStats[index] = {
        ...updatedStats[index],
        [field]: value,
      };

      return {
        ...prev,
        stats: updatedStats,
      };
    });
  };

  /* =========================
     SELECT IMAGE
  ========================= */

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB.");
      return;
    }

    setError("");
    setMessage("");

    setSelectedImage(file);

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  /* =========================
     UPLOAD IMAGE
  ========================= */

  const handleImageUpload = async () => {
    if (!selectedImage) {
      setError("Please choose an image first.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setMessage("");

      const uploadData = new FormData();
      uploadData.append("image", selectedImage);

      const response = await API.post(
        "/about/upload-image",
        uploadData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const imageUrl = response.data.imageUrl;

      if (!imageUrl) {
        throw new Error("Image URL not received from server.");
      }

      setFormData((prev) => ({
        ...prev,
        image: imageUrl,
      }));

      setImagePreview(imageUrl);
      setSelectedImage(null);

      setMessage("Image uploaded successfully.");
    } catch (err) {
      console.error("Image upload failed:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Image upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  /* =========================
     SAVE ABOUT
  ========================= */

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await API.put("/about", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response.data?.about || response.data;

      setFormData((prev) => ({
        ...prev,
        ...data,
        stats:
          Array.isArray(data.stats) && data.stats.length > 0
            ? data.stats
            : prev.stats,
      }));

      if (data.image) {
        setImagePreview(data.image);
      }

      setMessage("About information saved successfully.");
    } catch (err) {
      console.error("Failed to save About:", err);

      setError(
        err.response?.data?.message ||
          "Failed to save About information."
      );
    } finally {
      setSaving(false);
    }
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div className="admin-about-page">
        <div className="admin-about-loading">
          <LoaderCircle size={20} className="admin-spin" />
          <span>Loading About...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-about-page">

      <div className="admin-about-header">
        <div>
          <p className="admin-about-eyebrow">
            PORTFOLIO CONTENT
          </p>

          <h1>About Me</h1>

          <p className="admin-about-subtitle">
            Manage your About section, profile image and statistics.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave}>

        {/* BASIC INFORMATION */}

        <section className="admin-about-card">
          <div className="admin-about-card-heading">
            <div>
              <span>01</span>
              <h2>Basic Information</h2>
            </div>
          </div>

          <div className="admin-about-grid">

            <div className="admin-field">
              <label>Intro</label>

              <input
                type="text"
                name="intro"
                value={formData.intro}
                onChange={handleChange}
                placeholder="WHO I AM"
              />
            </div>

            <div className="admin-field admin-field-full">
              <label>Main Title</label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="I Turn Ideas Into Useful Web Experiences."
              />
            </div>

            <div className="admin-field admin-field-full">
              <label>Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Write your main About description..."
              />
            </div>

            <div className="admin-field admin-field-full">
              <label>Second Paragraph</label>

              <textarea
                name="paragraph"
                value={formData.paragraph}
                onChange={handleChange}
                rows="5"
                placeholder="Write another paragraph..."
              />
            </div>

          </div>
        </section>

        {/* PROFILE IMAGE */}

        <section className="admin-about-card">
          <div className="admin-about-card-heading">
            <div>
              <span>02</span>
              <h2>Profile Image</h2>
            </div>
          </div>

          <div className="about-image-upload-layout">

            <div className="about-image-preview">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="About profile"
                />
              ) : (
                <div className="about-image-empty">
                  <ImageIcon size={38} />
                  <span>No image selected</span>
                </div>
              )}
            </div>

            <div className="about-image-controls">

              <label className="about-upload-button">
                <Upload size={17} />

                <span>
                  {selectedImage ? "Change Image" : "Choose Image"}
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                />
              </label>

              {selectedImage && (
                <button
                  type="button"
                  className="about-upload-submit"
                  onClick={handleImageUpload}
                  disabled={uploading}
                >
                  {uploading ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="admin-spin"
                      />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload size={17} />
                      Upload Image
                    </>
                  )}
                </button>
              )}

              <p className="about-image-help">
                JPG, PNG or WEBP. Maximum 5MB.
              </p>

            </div>
          </div>

          {/* IMAGE URL */}

          <div className="admin-field admin-image-url-field">
            <label>Image URL</label>

            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Cloudinary image URL will appear here..."
            />

            {formData.image && (
              <p className="uploaded-url">
                Uploaded URL:{" "}
                <span>{formData.image}</span>
              </p>
            )}
          </div>
        </section>

        {/* PROFILE DETAILS */}

        <section className="admin-about-card">
          <div className="admin-about-card-heading">
            <div>
              <span>03</span>
              <h2>Profile Details</h2>
            </div>
          </div>

          <div className="admin-about-grid">

            <div className="admin-field">
              <label>Role</label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Full Stack Web Developer"
              />
            </div>

            <div className="admin-field">
              <label>Location</label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Mumbai, India"
              />
            </div>

            <div className="admin-field">
              <label>Availability</label>

              <input
                type="text"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                placeholder="Open to Opportunities"
              />
            </div>

            <div className="admin-field">
              <label>Resume URL</label>

              <input
                type="text"
                name="resumeUrl"
                value={formData.resumeUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>

          </div>
        </section>

        {/* STATISTICS */}

        <section className="admin-about-card">
          <div className="admin-about-card-heading">
            <div>
              <span>04</span>
              <h2>Statistics</h2>
            </div>
          </div>

          <div className="about-stats-admin">
            {formData.stats.map((stat, index) => (
              <div
                className="about-stat-admin"
                key={index}
              >
                <span className="about-stat-number">
                  0{index + 1}
                </span>

                <div className="admin-field">
                  <label>Value</label>

                  <input
                    type="text"
                    value={stat.value}
                    onChange={(e) =>
                      handleStatChange(
                        index,
                        "value",
                        e.target.value
                      )
                    }
                    placeholder="5+"
                  />
                </div>

                <div className="admin-field">
                  <label>Label</label>

                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) =>
                      handleStatChange(
                        index,
                        "label",
                        e.target.value
                      )
                    }
                    placeholder="Full Stack Projects"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MESSAGES */}

        {error && (
          <div className="admin-about-message admin-about-error">
            {error}
          </div>
        )}

        {message && (
          <div className="admin-about-message admin-about-success">
            {message}
          </div>
        )}

        {/* SAVE */}

        <div className="admin-about-actions">
          <button
            type="submit"
            className="admin-about-save"
            disabled={saving}
          >
            {saving ? (
              <>
                <LoaderCircle
                  size={18}
                  className="admin-spin"
                />
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save About
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
}

export default AdminAbout;
