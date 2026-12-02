import { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, X, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./AdminEducation.css";

const API_URL = "http://localhost:5000/api/education";

function AdminEducation() {
    const navigate = useNavigate();

    const [educations, setEducations] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        degree: "",
        institution: "",
        location: "",
        startYear: "",
        endYear: "",
        current: false,
        description: "",
        order: 0,
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const getToken = () => {
        return (
            localStorage.getItem("adminToken") ||
            localStorage.getItem("token")
        );
    };

    const fetchEducations = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(API_URL);

            setEducations(response.data);
        } catch (err) {
            console.error("Fetch education error:", err);

            setError("Unable to load education.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const token =
            localStorage.getItem("adminToken") ||
            localStorage.getItem("token");

        const admin = localStorage.getItem("admin");

        if (!token || !admin) {
            navigate("/admin/login");
            return;
        }

        fetchEducations();
    }, [navigate]);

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

    const resetForm = () => {
        setForm({
            degree: "",
            institution: "",
            location: "",
            startYear: "",
            endYear: "",
            current: false,
            description: "",
            order: 0,
        });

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

            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };

            if (editingId) {
                await axios.put(
                    `${API_URL}/${editingId}`,
                    form,
                    config
                );

                setMessage(
                    "Education updated successfully."
                );
            } else {
                await axios.post(
                    API_URL,
                    form,
                    config
                );

                setMessage(
                    "Education added successfully."
                );
            }

            setForm({
                degree: "",
                institution: "",
                location: "",
                startYear: "",
                endYear: "",
                current: false,
                description: "",
                order: 0,
            });

            setEditingId(null);

            await fetchEducations();
        } catch (err) {
            console.error(
                "Save education error:",
                err
            );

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
            institution:
                education.institution || "",
            location:
                education.location || "",
            startYear:
                education.startYear || "",
            endYear:
                education.endYear || "",
            current:
                education.current || false,
            description:
                education.description || "",
            order:
                education.order || 0,
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this education?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setMessage("");

            const token = getToken();

            await axios.delete(
                `${API_URL}/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setMessage(
                "Education deleted successfully."
            );

            await fetchEducations();
        } catch (err) {
            console.error(
                "Delete education error:",
                err
            );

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

        navigate("/admin/login");
    };

    return (
        <div className="admin-education-page">
            

            {/* =========================
                LIQUID BACKGROUND
            ========================= */}

            <div className="education-liquid-background">

                <div
                    className="
                        education-liquid-blob
                        education-blob-one
                    "
                />

                <div
                    className="
                        education-liquid-blob
                        education-blob-two
                    "
                />

                <div
                    className="
                        education-liquid-blob
                        education-blob-three
                    "
                />

            </div>


            {/* =========================
                MAIN CONTENT
            ========================= */}

            <div className="admin-education-container">

                {/* HEADER */}

                <div className="admin-education-header">

                    <div>

                        <span className="admin-eyebrow">
                            ONLY ALAM
                        </span>

                        <h1>
                            Education
                        </h1>

                        <p>
                            Manage your academic
                            background.
                        </p>

                    </div>

                    <button
                        className="admin-logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>


                {/* =========================
                    FORM CARD
                ========================= */}

                <div className="admin-education-form-card">

                    <div className="admin-card-title">

                        <div>

                            <span>
                                {editingId
                                    ? "EDIT EDUCATION"
                                    : "ADD EDUCATION"}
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

                        {/* FORM GRID */}

                        <div className="admin-form-grid">

                            {/* DEGREE */}

                            <div className="admin-form-group">

                                <label>
                                    Degree / Course
                                </label>

                                <input
                                    type="text"
                                    name="degree"
                                    value={form.degree}
                                    onChange={handleChange}
                                    placeholder="Bachelor of Engineering"
                                    required
                                />

                            </div>


                            {/* INSTITUTION */}

                            <div className="admin-form-group">

                                <label>
                                    Institution
                                </label>

                                <input
                                    type="text"
                                    name="institution"
                                    value={
                                        form.institution
                                    }
                                    onChange={handleChange}
                                    placeholder="Your College / University"
                                    required
                                />

                            </div>


                            {/* LOCATION */}

                            <div className="admin-form-group">

                                <label>
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={
                                        form.location
                                    }
                                    onChange={handleChange}
                                    placeholder="Mumbai, India"
                                />

                            </div>


                            {/* START YEAR */}

                            <div className="admin-form-group">

                                <label>
                                    Start Year
                                </label>

                                <input
                                    type="text"
                                    name="startYear"
                                    value={
                                        form.startYear
                                    }
                                    onChange={handleChange}
                                    placeholder="2022"
                                    required
                                />

                            </div>


                            {/* END YEAR */}

                            <div className="admin-form-group">

                                <label>
                                    End Year
                                </label>

                                <input
                                    type="text"
                                    name="endYear"
                                    value={
                                        form.endYear
                                    }
                                    onChange={handleChange}
                                    placeholder="2026"
                                    disabled={
                                        form.current
                                    }
                                />

                            </div>


                            {/* ORDER */}

                            <div className="admin-form-group">

                                <label>
                                    Display Order
                                </label>

                                <input
                                    type="number"
                                    name="order"
                                    value={
                                        form.order
                                    }
                                    onChange={handleChange}
                                    min="0"
                                />

                            </div>

                        </div>


                        {/* CURRENT */}

                        <label className="admin-checkbox">

                            <input
                                type="checkbox"
                                name="current"
                                checked={
                                    form.current
                                }
                                onChange={handleChange}
                            />

                            <span>
                                Currently studying here
                            </span>

                        </label>


                        {/* DESCRIPTION */}

                        <div className="admin-form-group">

                            <label>
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={
                                    form.description
                                }
                                onChange={handleChange}
                                rows="5"
                                placeholder="Briefly describe your education..."
                            />

                        </div>


                        {/* SUCCESS */}

                        {message && (
                            <div className="admin-success-message">
                                {message}
                            </div>
                        )}


                        {/* ERROR */}

                        {error && (
                            <div className="admin-error-message">
                                {error}
                            </div>
                        )}


                        {/* SAVE */}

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


                {/* =========================
                    EDUCATION LIST
                ========================= */}

                <div className="admin-education-list-card">

                    <div className="admin-card-title">

                        <div>

                            <span>
                                YOUR EDUCATION
                            </span>

                            <h2>
                                Education entries
                            </h2>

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

                            {educations.map(
                                (education) => (

                                    <div
                                        className="admin-education-item"
                                        key={
                                            education._id
                                        }
                                    >

                                        <div className="admin-education-item-content">

                                            <div className="admin-education-item-meta">

                                                {
                                                    education.startYear
                                                }

                                                {" — "}

                                                {education.current
                                                    ? "Present"
                                                    : education.endYear}

                                            </div>


                                            <h3>
                                                {
                                                    education.degree
                                                }
                                            </h3>


                                            <h4>
                                                {
                                                    education.institution
                                                }
                                            </h4>


                                            {education.location && (
                                                <p>
                                                    {
                                                        education.location
                                                    }
                                                </p>
                                            )}


                                            {education.description && (
                                                <div className="admin-education-description">
                                                    {
                                                        education.description
                                                    }
                                                </div>
                                            )}

                                        </div>


                                        <div className="admin-item-actions">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(
                                                        education
                                                    )
                                                }
                                                className="admin-edit-button"
                                            >
                                                <Pencil
                                                    size={16}
                                                />

                                                Edit
                                            </button>


                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(
                                                        education._id
                                                    )
                                                }
                                                className="admin-delete-button"
                                            >
                                                <Trash2
                                                    size={16}
                                                />

                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default AdminEducation;