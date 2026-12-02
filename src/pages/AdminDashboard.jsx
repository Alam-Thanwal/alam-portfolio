import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import {
    LayoutDashboard,
    FolderKanban,
    Code,
    BriefcaseBusiness,
    GraduationCap,
    UserRound,
    UserRoundPen,
    LogOut,
} from "lucide-react";

import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const token = localStorage.getItem("token");
        const admin = localStorage.getItem("admin");

        if (!token || !admin) {
            navigate("/admin/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        navigate("/admin/login");
    };

    const isActive = (path) => {
        return location.pathname === path ? "active" : "";
    };

    return (
        <div className="admin-dashboard">

            {/* LIQUID BACKGROUND */}
            <div className="admin-liquid-background">
                <div className="admin-liquid-blob admin-blob-one"></div>
                <div className="admin-liquid-blob admin-blob-two"></div>
                <div className="admin-liquid-blob admin-blob-three"></div>
            </div>

            {/* SIDEBAR */}
            <aside className="admin-sidebar">

                <div className="admin-sidebar-top">

                    <h2>
                        Alam<span>.</span>
                    </h2>

                    <p className="admin-sidebar-label">
                        ADMIN PANEL
                    </p>

                    <nav className="admin-navigation">

                        <Link
                            to="/admin/dashboard"
                            className={isActive("/admin/dashboard")}
                        >
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            to="/admin/profile"
                            className={isActive("/admin/profile")}
                        >
                            <UserRound size={18} />
                            <span>Profile</span>
                        </Link>
                        <Link to="/admin/about">
                            <UserRoundPen size={18} />
                            About
                        </Link>

                        <Link
                            to="/admin/skills"
                            className={isActive("/admin/skills")}
                        >
                            <Code size={18} />
                            <span>Skills</span>
                        </Link>

                        <Link
                            to="/admin/projects"
                            className={isActive("/admin/projects")}
                        >
                            <FolderKanban size={18} />
                            <span>Projects</span>
                        </Link>

                        <Link
                            to="/admin/experience"
                            className={isActive("/admin/experience")}
                        >
                            <BriefcaseBusiness size={18} />
                            <span>Experience</span>
                        </Link>

                        <Link
                            to="/admin/education"
                            className={isActive("/admin/education")}
                        >
                            <GraduationCap size={18} />
                            <span>Education</span>
                        </Link>

                    </nav>

                </div>

                <button
                    className="admin-logout"
                    onClick={handleLogout}
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>

            </aside>

            {/* RIGHT SIDE CONTENT */}
            <main className="admin-main">

                <Outlet />

            </main>

        </div>
    );
}

export default AdminDashboard;