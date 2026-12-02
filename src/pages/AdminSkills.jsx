import { useEffect, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Pencil,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AdminSkills.css";

function AdminSkills() {
  const [skills, setSkills] = useState([]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("Intermediate");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editLevel, setEditLevel] = useState("Intermediate");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchSkills = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/skills"
      );

      setSkills(response.data);
    } catch (error) {
      console.error("Failed to fetch skills:", error);
      setError("Failed to load skills.");
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const addSkill = async (e) => {
    e.preventDefault();

    if (!name.trim() || !category.trim()) {
      setError("Skill name and category are required.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await axios.post(
        "http://localhost:5000/api/skills",
        {
          name: name.trim(),
          category: category.trim(),
          level,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setName("");
      setCategory("");
      setLevel("Intermediate");

      setMessage("Skill added successfully.");

      await fetchSkills();
    } catch (error) {
      console.error("Failed to add skill:", error);

      setError(
        error.response?.data?.message ||
          "Failed to add skill."
      );
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (skill) => {
    setEditingId(skill._id);
    setEditName(skill.name);
    setEditCategory(skill.category);
    setEditLevel(skill.level);

    setError("");
    setMessage("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditCategory("");
    setEditLevel("Intermediate");
  };

  const updateSkill = async (e) => {
    e.preventDefault();

    if (!editName.trim() || !editCategory.trim()) {
      setError("Skill name and category are required.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await axios.put(
        `http://localhost:5000/api/skills/${editingId}`,
        {
          name: editName.trim(),
          category: editCategory.trim(),
          level: editLevel,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      cancelEdit();

      setMessage("Skill updated successfully.");

      await fetchSkills();
    } catch (error) {
      console.error("Failed to update skill:", error);

      setError(
        error.response?.data?.message ||
          "Failed to update skill."
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteSkill = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setMessage("");

      await axios.delete(
        `http://localhost:5000/api/skills/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Skill deleted successfully.");

      await fetchSkills();
    } catch (error) {
      console.error("Failed to delete skill:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete skill."
      );
    }
  };

  return (
    <div className="admin-skills-page">
      <div className="admin-skills-liquid admin-skills-liquid-one"></div>
      <div className="admin-skills-liquid admin-skills-liquid-two"></div>

      <div className="admin-skills-container">
        <Link
          to="/admin/dashboard"
          className="admin-skills-back"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="admin-skills-title">
          <span>PORTFOLIO CONTROL</span>
          <h1>Manage Skills</h1>
          <p>
            Add, update and remove the technical skills
            displayed on your portfolio.
          </p>
        </div>

        {message && (
          <div className="admin-skills-message success">
            {message}
          </div>
        )}

        {error && (
          <div className="admin-skills-message error">
            {error}
          </div>
        )}

        <section className="admin-skill-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>
                {editingId ? "Edit Skill" : "Add New Skill"}
              </h2>

              <p>
                {editingId
                  ? "Update the selected skill."
                  : "Add a new skill to your portfolio."}
              </p>
            </div>
          </div>

          <form
            className="admin-skill-form"
            onSubmit={editingId ? updateSkill : addSkill}
          >
            <div className="admin-form-group">
              <label>Skill Name</label>

              <input
                type="text"
                placeholder="e.g. React.js"
                value={editingId ? editName : name}
                onChange={(e) =>
                  editingId
                    ? setEditName(e.target.value)
                    : setName(e.target.value)
                }
              />
            </div>

            <div className="admin-form-group">
              <label>Category</label>

              <input
                type="text"
                placeholder="e.g. Frontend"
                value={
                  editingId ? editCategory : category
                }
                onChange={(e) =>
                  editingId
                    ? setEditCategory(e.target.value)
                    : setCategory(e.target.value)
                }
              />
            </div>

            <div className="admin-form-group">
              <label>Level</label>

              <select
                value={editingId ? editLevel : level}
                onChange={(e) =>
                  editingId
                    ? setEditLevel(e.target.value)
                    : setLevel(e.target.value)
                }
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="admin-form-actions">
              <button
                type="submit"
                className="admin-save-skill"
                disabled={loading}
              >
                <Plus size={17} />

                {loading
                  ? "Saving..."
                  : editingId
                  ? "Update Skill"
                  : "Add Skill"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="admin-cancel-skill"
                  onClick={cancelEdit}
                >
                  <X size={17} />
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="admin-skills-section">
          <div className="admin-skills-section-heading">
            <div>
              <span>YOUR DATA</span>
              <h2>Current Skills</h2>
            </div>

            <p>{skills.length} skills</p>
          </div>

          {skills.length === 0 ? (
            <div className="admin-empty-skills">
              <p>No skills added yet.</p>
            </div>
          ) : (
            <div className="admin-skills-list">
              {skills.map((skill) => (
                <div
                  className="admin-skill-card"
                  key={skill._id}
                >
                  <div className="admin-skill-card-top">
                    <div className="admin-skill-symbol">
                      ✦
                    </div>

                    <span className="admin-skill-level">
                      {skill.level}
                    </span>
                  </div>

                  <h3>{skill.name}</h3>

                  <p>{skill.category}</p>

                  <div className="admin-skill-actions">
                    <button
                      className="admin-edit-skill"
                      onClick={() => startEdit(skill)}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      className="admin-delete-skill"
                      onClick={() =>
                        deleteSkill(skill._id)
                      }
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminSkills;