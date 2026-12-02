
import { useEffect, useState } from "react";
import { Pencil, Trash2, X, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./AdminEducation.css";

const emptyForm = {
  degree: "",
  institution: "",
  location: "",
  startYear: "",
  endYear: "",
  current: false,
  description: "",
  order: 0,
};

function AdminEducation() {
  const navigate = useNavigate();

  const [educations, setEducations] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = () =>
    localStorage.getItem("adminToken") ||
    localStorage.getItem("token");

  const fetchEducations = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/education");

      const data = response.data;

      setEducations(
        Array.isArray(data)
          ? data
          : Array.isArray(data.educations)
          ? data.educations
          : []
      );
    } catch (err) {
      console.error("Fetch education error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load education."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = getToken();
    const admin = localStorage.getItem("admin");

    if (!token || !admin) {
      navigate("/admin/login", { replace: true });
      return;
    }

    fetchEducations();
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const token = getToken();

      if (!token) {
        setError("Admin session expired. Please login again.");
        return;
      }

      if (!form.degree.trim()) {
        setError("Degree / Course is required.");
        return;
      }

      if (!form.institution.trim()) {
        setError("Institution is required.");
        return;
      }

      if (!form.startYear.trim()) {
        setError("Start year is required.");
        return;
      }

      const data = {
        degree: form.degree.trim(),
        institution: form.institution.trim(),
        location: form.location.trim(),
        startYear: form.startYear.trim(),
        endYear: form.current ? "" : form.endYear.trim(),
        current: form.current,
        description: form.description.trim(),
        order: Number(form.order) || 0,
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (editingId) {
        await API.put(
          `/education/${editingId}`,
          data,
          config
        );

        setMessage("Education updated successfully.");
      } else {
        await API.post("/education", data, config);

        setMessage("Education added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);

      await fetchEducations();
    } catch (err) {
      console.error("Save education error:", err);

      setError(
        err.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (education) => {
    setEditingId(education._id);

    setForm({
      degree: education.degree || "",
      institution: education.institution || "",
      location: education.location || "",
      startYear: education.startYear || "",
      endYear: education.endYear || "",
      current: education.current || false,
      description: education.description || "",
      order: education.order || 0,
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this education?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const token = getToken();

      if (!token) {
        setError("Admin session expired. Please login again.");
        return;
      }

      await API.delete(`/education/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Education deleted successfully.");

      if (editingId === id) {
        setForm(emptyForm);
        setEditingId(null);
      }

      await fetchEducations();
    } catch (err) {
      console.error("Delete education error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to delete education."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-education-page">
      <div className="education-liquid-background">
        <div className="education-liquid-blob education-blob-one" />
        <div className="education-liquid-blob education-blob-two" />
        <div className="education-liquid-blob education-blob-three" />
      </div>

      <div className="admin-education-container">
        <div className="admin-education-header">
          <div>
            <span className="admin-eyebrow">
              ONLY ALAM
            </span>

            <h1>Education</h1>

            <p>
              Manage your academic background.
            </p>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        <div className="admin-education-form-card">
          <div className="admin-card-title">
            <div>
              <span>
                {editingId ? "EDIT EDUCATION" : "ADD EDUCATION"}
              </span>

              <h2>
                {editingId
                  ? "Update education"
                  : "Add new education"}
              </h2>
            </div>

            {editingId && (
              <button
                type="button"
                className="admin-cancel-button"
                onClick={resetForm}
              >
                <X size={17} />
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>Degree / Course</label>

                <input
                  type="text"
                  name="degree"
                  value={form.degree}
                  onChange={handleChange}
                  placeholder="Bachelor of Engineering"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Institution</label>

                <input
                  type="text"
                  name="institution"
                  value={form.institution}
                  onChange={handleChange}
                  placeholder="Your College / University"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Location</label>

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Mumbai, India"
                />
              </div>

              <div className="admin-form-group">
                <label>Start Year</label>

                <input
                  type="text"
                  name="startYear"
                  value={form.startYear}
                  onChange={handleChange}
                  placeholder="2022"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>End Year</label>

                <input
                  type="text"
                  name="endYear"
                  value={form.endYear}
                  onChange={handleChange}
                  placeholder="2026"
                  disabled={form.current}
                />
              </div>

              <div className="admin-form-group">
                <label>Display Order</label>

                <input
                  type="number"
                  name="order"
                  value={form.order}
                  onChange={handleChange}
                  min="0"
                />
              </div>
            </div>

            <label className="admin-checkbox">
              <input
                type="checkbox"
                name="current"
                checked={form.current}
                onChange={handleChange}
              />

              <span>Currently studying here</span>
            </label>

            <div className="admin-form-group">
              <label>Description</label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="5"
                placeholder="Briefly describe your education..."
              />
            </div>

            {message && (
              <div className="admin-success-message">
                {message}
              </div>
            )}

            {error && (
              <div className="admin-error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="admin-save-button"
              disabled={saving}
            >
              <Plus size={18} />

              {saving
                ? "Saving..."
                : editingId
                ? "Update Education"
                : "Add Education"}
            </button>
          </form>
        </div>

        <div className="admin-education-list-card">
          <div className="admin-card-title">
            <div>
              <span>YOUR EDUCATION</span>
              <h2>Education entries</h2>
            </div>
          </div>

          {loading ? (
            <div className="admin-empty-state">
              Loading education...
            </div>
          ) : educations.length === 0 ? (
            <div className="admin-empty-state">
              No education added yet.
            </div>
          ) : (
            <div className="admin-education-list">
              {educations.map((education) => (
                <div
                  className="admin-education-item"
                  key={education._id}
                >
                  <div className="admin-education-item-content">
                    <div className="admin-education-item-meta">
                      {education.startYear}
                      {" — "}
                      {education.current
                        ? "Present"
                        : education.endYear}
                    </div>

                    <h3>{education.degree}</h3>

                    <h4>{education.institution}</h4>

                    {education.location && (
                      <p>{education.location}</p>
                    )}

                    {education.description && (
                      <div className="admin-education-description">
                        {education.description}
                      </div>
                    )}
                  </div>

                  <div className="admin-item-actions">
                    <button
                      type="button"
                      onClick={() => handleEdit(education)}
                      className="admin-edit-button"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(education._id)}
                      className="admin-delete-button"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminEducation;
