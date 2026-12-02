import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AdminExperience.css";

const API_URL =
  "http://localhost:5000/api/experiences";

const emptyForm = {
  role: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
  technologies: "",
  order: 0,
};

function AdminExperience() {
  const [experiences, setExperiences] =
    useState([]);

  const [form, setForm] =
    useState(emptyForm);

  const [editingId, setEditingId] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [fetching, setFetching] =
    useState(true);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const token =
    localStorage.getItem("token");

  const fetchExperiences = async () => {
    try {
      setFetching(true);
      setError("");

      const response =
        await axios.get(API_URL);

      setExperiences(response.data);
    } catch (err) {
      console.error(
        "Failed to fetch experiences:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to fetch experiences."
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (!token) {
        setError(
          "Admin session expired. Please login again."
        );
        return;
      }

      if (!form.role.trim()) {
        setError("Job role is required.");
        return;
      }

      if (!form.company.trim()) {
        setError("Company name is required.");
        return;
      }

      if (!form.startDate.trim()) {
        setError("Start date is required.");
        return;
      }

      if (!form.description.trim()) {
        setError("Description is required.");
        return;
      }

      const data = {
        role: form.role.trim(),
        company: form.company.trim(),
        location: form.location.trim(),
        startDate: form.startDate.trim(),
        endDate: form.current
          ? ""
          : form.endDate.trim(),
        current: form.current,
        description:
          form.description.trim(),
        technologies: JSON.stringify(
          form.technologies
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        ),
        order: Number(form.order) || 0,
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (editingId) {
        await axios.put(
          `${API_URL}/${editingId}`,
          data,
          config
        );

        setMessage(
          "Experience updated successfully."
        );
      } else {
        await axios.post(
          API_URL,
          data,
          config
        );

        setMessage(
          "Experience created successfully."
        );
      }

      await fetchExperiences();

      setForm(emptyForm);
      setEditingId(null);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error(
        "Experience save error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to save experience."
      );
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (experience) => {
    setEditingId(experience._id);

    setForm({
      role: experience.role || "",
      company: experience.company || "",
      location:
        experience.location || "",
      startDate:
        experience.startDate || "",
      endDate:
        experience.endDate || "",
      current:
        experience.current || false,
      description:
        experience.description || "",
      technologies:
        experience.technologies?.join(
          ", "
        ) || "",
      order: experience.order || 0,
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setError("");
  };

  const handleDelete = async (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this experience?"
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

      await fetchExperiences();

      setMessage(
        "Experience deleted successfully."
      );

      if (editingId === id) {
        setEditingId(null);
        setForm(emptyForm);
      }
    } catch (err) {
      console.error(
        "Delete experience error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to delete experience."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    window.location.href =
      "/admin/login";
  };

  return (
    <div className="admin-experience-page">
      <div className="admin-experience-liquid liquid-one"></div>
      <div className="admin-experience-liquid liquid-two"></div>
      <div className="admin-experience-liquid liquid-three"></div>

      <div className="admin-experience-container">
        <header className="admin-experience-header">
          <div>
            <Link
              to="/admin/dashboard"
              className="admin-experience-back"
            >
              <ArrowLeft size={17} />
              Dashboard
            </Link>

            <div className="admin-experience-heading">
              <BriefcaseBusiness size={28} />

              <div>
                <p className="admin-experience-label">
                  PORTFOLIO MANAGEMENT
                </p>

                <h1>Experience</h1>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="admin-experience-logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        {message && (
          <div className="admin-experience-message success">
            {message}
          </div>
        )}

        {error && (
          <div className="admin-experience-message error">
            {error}
          </div>
        )}

        <section className="admin-experience-panel">
          <div className="admin-experience-panel-header">
            <div>
              <p className="admin-experience-label">
                {editingId
                  ? "EDIT EXPERIENCE"
                  : "NEW EXPERIENCE"}
              </p>

              <h2>
                {editingId
                  ? "Update Experience"
                  : "Add Experience"}
              </h2>
            </div>

            {editingId && (
              <button
                type="button"
                className="admin-experience-close"
                onClick={cancelEdit}
              >
                <X size={20} />
              </button>
            )}
          </div>

          <form
            className="admin-experience-form"
            onSubmit={handleSubmit}
          >
            <div className="experience-form-grid">
              <div className="admin-experience-group">
                <label>Job Role</label>

                <input
                  name="role"
                  type="text"
                  placeholder="Frontend Developer"
                  value={form.role}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="admin-experience-group">
                <label>Company</label>

                <input
                  name="company"
                  type="text"
                  placeholder="Company Name"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="admin-experience-group">
                <label>Location</label>

                <input
                  name="location"
                  type="text"
                  placeholder="Mumbai, India"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>

              <div className="admin-experience-group">
                <label>Start Date</label>

                <input
                  name="startDate"
                  type="text"
                  placeholder="Oct 2024"
                  value={form.startDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="admin-experience-group">
                <label>End Date</label>

                <input
                  name="endDate"
                  type="text"
                  placeholder="Feb 2025"
                  value={form.endDate}
                  onChange={handleChange}
                  disabled={form.current}
                />
              </div>

              <div className="admin-experience-group">
                <label>Display Order</label>

                <input
                  name="order"
                  type="number"
                  min="0"
                  value={form.order}
                  onChange={handleChange}
                />
              </div>
            </div>

            <label className="admin-experience-current">
              <input
                type="checkbox"
                name="current"
                checked={form.current}
                onChange={handleChange}
              />

              <span>
                I currently work here
              </span>
            </label>

            <div className="admin-experience-group">
              <label>Description</label>

              <textarea
                name="description"
                rows="6"
                placeholder="Describe your responsibilities, work and achievements..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-experience-group">
              <label>Technologies</label>

              <input
                name="technologies"
                type="text"
                placeholder="React, JavaScript, Node.js"
                value={form.technologies}
                onChange={handleChange}
              />

              <small>
                Separate technologies with commas.
              </small>
            </div>

            <div className="admin-experience-actions">
              <button
                type="submit"
                className="admin-experience-save"
                disabled={loading}
              >
                <Plus size={18} />

                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Experience"
                  : "Save Experience"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="admin-experience-cancel"
                  onClick={cancelEdit}
                  disabled={loading}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="admin-experience-list-section">
          <div className="admin-experience-list-header">
            <div>
              <p className="admin-experience-label">
                YOUR CAREER
              </p>

              <h2>All Experience</h2>
            </div>

            <span>
              {experiences.length}{" "}
              {experiences.length === 1
                ? "Experience"
                : "Experiences"}
            </span>
          </div>

          {fetching && (
            <div className="admin-experience-empty">
              Loading experience...
            </div>
          )}

          {!fetching &&
            experiences.length === 0 && (
              <div className="admin-experience-empty">
                <BriefcaseBusiness
                  size={35}
                />

                <h3>
                  No experience added yet
                </h3>

                <p>
                  Add your first experience
                  using the form above.
                </p>
              </div>
            )}

          {!fetching &&
            experiences.length > 0 && (
              <div className="admin-experience-list">
                {experiences.map(
                  (experience) => (
                    <article
                      className="admin-experience-card"
                      key={experience._id}
                    >
                      <div className="admin-experience-card-top">
                        <div>
                          <span className="admin-experience-role">
                            {experience.role}
                          </span>

                          <h3>
                            {experience.company}
                          </h3>
                        </div>

                        <span className="admin-experience-dates">
                          {experience.startDate}
                          {" — "}
                          {experience.current
                            ? "Present"
                            : experience.endDate}
                        </span>
                      </div>

                      {experience.location && (
                        <p className="admin-experience-location">
                          {experience.location}
                        </p>
                      )}

                      <p className="admin-experience-description">
                        {experience.description}
                      </p>

                      {experience.technologies
                        ?.length > 0 && (
                        <div className="admin-experience-tech">
                          {experience.technologies.map(
                            (
                              technology,
                              index
                            ) => (
                              <span
                                key={`${experience._id}-${index}`}
                              >
                                {technology}
                              </span>
                            )
                          )}
                        </div>
                      )}

                      <div className="admin-experience-card-actions">
                        <button
                          type="button"
                          className="admin-experience-edit"
                          onClick={() =>
                            startEdit(
                              experience
                            )
                          }
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          className="admin-experience-delete"
                          onClick={() =>
                            handleDelete(
                              experience._id
                            )
                          }
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </article>
                  )
                )}
              </div>
            )}
        </section>
      </div>
    </div>
  );
}

export default AdminExperience;