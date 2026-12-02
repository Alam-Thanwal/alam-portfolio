import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  FolderKanban,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AdminProjects.css";

const API_URL = "http://localhost:5000/api/projects";

const emptyForm = {
  title: "",
  description: "",
  techStack: "",
  image: "",
  liveUrl: "",
  githubUrl: "",
  featured: false,
  order: 0,
};

function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // =========================
  // FETCH PROJECTS
  // =========================
  const fetchProjects = async () => {
    try {
      setFetching(true);
      setError("");

      const response = await axios.get(API_URL);

      setProjects(response.data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);

      setError(
        err.response?.data?.message ||
          "Failed to fetch projects."
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // =========================
  // INPUT CHANGE
  // =========================
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      const file = files?.[0];

      setForm((prev) => ({
        ...prev,
        image: file || "",
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (!token) {
        setError("Admin session expired. Please login again.");
        return;
      }

      if (!form.title.trim()) {
        setError("Project title is required.");
        return;
      }

      if (!form.description.trim()) {
        setError("Project description is required.");
        return;
      }

      const formData = new FormData();

      formData.append("title", form.title.trim());

      formData.append(
        "description",
        form.description.trim()
      );

      const techStackArray = form.techStack
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      formData.append(
        "techStack",
        JSON.stringify(techStackArray)
      );

      formData.append(
        "liveUrl",
        form.liveUrl.trim()
      );

      formData.append(
        "githubUrl",
        form.githubUrl.trim()
      );

      formData.append(
        "featured",
        form.featured
      );

      formData.append(
        "order",
        Number(form.order) || 0
      );

      // Only send image if a NEW file was selected
      if (form.image instanceof File) {
        formData.append("image", form.image);
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (editingId) {
        await axios.put(
          `${API_URL}/${editingId}`,
          formData,
          config
        );

        setMessage("Project updated successfully.");
      } else {
        await axios.post(
          API_URL,
          formData,
          config
        );

        setMessage("Project created successfully.");
      }

      // ==================================
      // IMPORTANT:
      // REFRESH PROJECTS AFTER SAVE
      // ==================================
      await fetchProjects();

      // Reset form
      setForm(emptyForm);
      setEditingId(null);

      // Scroll to projects list
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error(
        "Project save error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to save project."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // EDIT
  // =========================
  const startEdit = (project) => {
    setEditingId(project._id);

    setForm({
      title: project.title || "",
      description: project.description || "",
      techStack:
        project.techStack?.join(", ") || "",
      image: "",
      liveUrl: project.liveUrl || "",
      githubUrl: project.githubUrl || "",
      featured: project.featured || false,
      order: project.order || 0,
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // CANCEL EDIT
  // =========================
  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);

    setMessage("");
    setError("");
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await axios.delete(
        `${API_URL}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Refresh list after delete
      await fetchProjects();

      setMessage(
        "Project deleted successfully."
      );

      // If deleted project was being edited
      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    } catch (err) {
      console.error(
        "Delete project error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to delete project."
      );
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    window.location.href = "/admin/login";
  };

  // =========================
  // IMAGE PREVIEW
  // =========================
  const selectedImagePreview =
    form.image instanceof File
      ? URL.createObjectURL(form.image)
      : "";

  return (
    <div className="admin-projects-page">
      {/* Liquid Background */}
      <div className="admin-projects-liquid admin-projects-liquid-one"></div>
      <div className="admin-projects-liquid admin-projects-liquid-two"></div>
      <div className="admin-projects-liquid admin-projects-liquid-three"></div>

      <div className="admin-projects-container">
        {/* HEADER */}
        <div className="admin-projects-header">
          <div>
            <Link
              to="/admin/dashboard"
              className="admin-back-link"
            >
              <ArrowLeft size={17} />
              Dashboard
            </Link>

            <div className="admin-projects-heading">
              <FolderKanban size={28} />

              <div>
                <p className="admin-projects-label">
                  PORTFOLIO MANAGEMENT
                </p>

                <h1>Projects</h1>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        {/* MESSAGE */}
        {message && (
          <div className="admin-projects-message success">
            {message}
          </div>
        )}

        {error && (
          <div className="admin-projects-message error">
            {error}
          </div>
        )}

        {/* FORM PANEL */}
        <section className="admin-project-panel">
          <div className="admin-project-panel-header">
            <div>
              <p className="admin-projects-label">
                {editingId
                  ? "EDIT PROJECT"
                  : "NEW PROJECT"}
              </p>

              <h2>
                {editingId
                  ? "Update Project"
                  : "Add Project"}
              </h2>
            </div>

            {editingId && (
              <button
                type="button"
                className="admin-cancel-icon"
                onClick={cancelEdit}
                title="Cancel edit"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <form
            className="admin-project-form"
            onSubmit={handleSubmit}
          >
            {/* TITLE */}
            <div className="admin-form-group">
              <label htmlFor="title">
                Project Title
              </label>

              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Noor-e-Madina Medical"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            {/* DESCRIPTION */}
            <div className="admin-form-group">
              <label htmlFor="description">
                Description
              </label>

              <textarea
                id="description"
                name="description"
                placeholder="Describe your project..."
                value={form.description}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>

            {/* TECH STACK */}
            <div className="admin-form-group">
              <label htmlFor="techStack">
                Tech Stack
              </label>

              <input
                id="techStack"
                name="techStack"
                type="text"
                placeholder="React, Node.js, MongoDB, Express"
                value={form.techStack}
                onChange={handleChange}
              />

              <small>
                Separate technologies with commas.
              </small>
            </div>

            {/* IMAGE */}
            <div className="admin-form-group">
              <label htmlFor="image">
                Project Image
              </label>

              <input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                onChange={handleChange}
              />

              <small>
                JPG, PNG, WEBP — maximum 5MB.
              </small>

              {/* NEW IMAGE PREVIEW */}
              {selectedImagePreview && (
                <div className="admin-image-preview">
                  <p>New Image Preview</p>

                  <img
                    src={selectedImagePreview}
                    alt="Selected project"
                  />
                </div>
              )}

              {/* EXISTING IMAGE WHEN EDITING */}
              {!selectedImagePreview &&
                editingId &&
                (() => {
                  const currentProject =
                    projects.find(
                      (project) =>
                        project._id === editingId
                    );

                  if (!currentProject?.image) {
                    return null;
                  }

                  return (
                    <div className="admin-image-preview">
                      <p>Current Image</p>

                      <img
                        src={currentProject.image}
                        alt={
                          currentProject.title
                        }
                      />
                    </div>
                  );
                })()}

              {/* SELECTED FILE NAME */}
              {form.image instanceof File && (
                <p className="admin-selected-image">
                  Selected: {form.image.name}
                </p>
              )}
            </div>

            {/* LIVE URL */}
            <div className="admin-form-group">
              <label htmlFor="liveUrl">
                Live Demo URL
              </label>

              <input
                id="liveUrl"
                name="liveUrl"
                type="url"
                placeholder="https://example.com"
                value={form.liveUrl}
                onChange={handleChange}
              />
            </div>

            {/* GITHUB URL */}
            <div className="admin-form-group">
              <label htmlFor="githubUrl">
                GitHub URL
              </label>

              <input
                id="githubUrl"
                name="githubUrl"
                type="url"
                placeholder="https://github.com/..."
                value={form.githubUrl}
                onChange={handleChange}
              />
            </div>

            {/* ORDER */}
            <div className="admin-form-group">
              <label htmlFor="order">
                Display Order
              </label>

              <input
                id="order"
                name="order"
                type="number"
                min="0"
                value={form.order}
                onChange={handleChange}
              />
            </div>

            {/* FEATURED */}
            <label className="admin-project-checkbox">
              <input
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
              />

              <span>
                Show as Featured Project
              </span>
            </label>

            {/* BUTTONS */}
            <div className="admin-project-form-actions">
              <button
                type="submit"
                className="admin-save-project"
                disabled={loading}
              >
                <Plus size={18} />

                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Project"
                  : "Save Project"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="admin-cancel-project"
                  onClick={cancelEdit}
                  disabled={loading}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* PROJECT LIST */}
        <section className="admin-projects-section">
          <div className="admin-projects-section-header">
            <div>
              <p className="admin-projects-label">
                YOUR WORK
              </p>

              <h2>All Projects</h2>
            </div>

            <span className="admin-project-count">
              {projects.length}{" "}
              {projects.length === 1
                ? "Project"
                : "Projects"}
            </span>
          </div>

          {/* LOADING */}
          {fetching && (
            <div className="admin-projects-empty">
              Loading projects...
            </div>
          )}

          {/* EMPTY */}
          {!fetching &&
            projects.length === 0 && (
              <div className="admin-projects-empty">
                <FolderKanban size={35} />

                <h3>No projects yet</h3>

                <p>
                  Add your first project using
                  the form above.
                </p>
              </div>
            )}

          {/* PROJECTS */}
          {!fetching &&
            projects.length > 0 && (
              <div className="admin-projects-list">
                {projects.map((project) => (
                  <article
                    className="admin-project-card"
                    key={project._id}
                  >
                    {/* IMAGE */}
                    {project.image ? (
                      <div className="admin-project-image">
                        <img
                          src={project.image}
                          alt={project.title}
                        />

                        {project.featured && (
                          <span className="admin-project-featured">
                            Featured
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="admin-project-image admin-project-no-image">
                        <FolderKanban size={35} />

                        {project.featured && (
                          <span className="admin-project-featured">
                            Featured
                          </span>
                        )}
                      </div>
                    )}

                    {/* CONTENT */}
                    <div className="admin-project-card-content">
                      <div className="admin-project-card-top">
                        <div>
                          <h3>
                            {project.title}
                          </h3>

                          <p>
                            {project.description}
                          </p>
                        </div>
                      </div>

                      {/* TECH */}
                      {project.techStack?.length >
                        0 && (
                        <div className="admin-project-tech">
                          {project.techStack.map(
                            (tech, index) => (
                              <span
                                key={`${project._id}-${index}`}
                              >
                                {tech}
                              </span>
                            )
                          )}
                        </div>
                      )}

                      {/* LINKS */}
                      <div className="admin-project-links">
                        {project.liveUrl && (
                          <a
                            href={
                              project.liveUrl
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live Demo
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={
                              project.githubUrl
                            }
                            target="_blank"
                            rel="noreferrer"
                          >
                            GitHub
                          </a>
                        )}
                      </div>

                      {/* ACTIONS */}
                      <div className="admin-project-actions">
                        <button
                          type="button"
                          className="admin-edit-project"
                          onClick={() =>
                            startEdit(project)
                          }
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          className="admin-delete-project"
                          onClick={() =>
                            handleDelete(
                              project._id
                            )
                          }
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
        </section>
      </div>
    </div>
  );
}

export default AdminProjects;