import { useEffect, useState } from "react";
import { LockKeyhole, ArrowLeft } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import "./AdminLogin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();


  /* =========================
     ALREADY LOGGED IN
  ========================= */

  useEffect(() => {
    const token = localStorage.getItem("token");
    const admin = localStorage.getItem("admin");

    if (token && admin) {
      navigate("/admin/dashboard", {
        replace: true,
      });
    }
  }, [navigate]);


  /* =========================
     LOGIN
  ========================= */

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      /* SAVE AUTH */

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "admin",
        JSON.stringify(response.data.admin)
      );


      /* GO TO DASHBOARD
         WITHOUT KEEPING LOGIN PAGE IN HISTORY
      */

      navigate("/admin/dashboard", {
        replace: true,
      });

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="admin-login-page">

      {/* =========================
          LIQUID BACKGROUND
      ========================= */}

      <div className="admin-liquid admin-liquid-one"></div>

      <div className="admin-liquid admin-liquid-two"></div>

      <div className="admin-liquid admin-liquid-three"></div>


      {/* =========================
          LOGIN CARD
      ========================= */}

      <div className="admin-login-card">

        <Link
          to="/"
          className="admin-back"
        >
          <ArrowLeft size={17} />
          Back to Portfolio
        </Link>


        <div className="admin-login-icon">
          <LockKeyhole size={26} />
        </div>


        <p className="admin-label">
          PRIVATE ACCESS
        </p>


        <h1>
          Only Alam
        </h1>


        <p className="admin-subtitle">
          This area is restricted to the portfolio owner.
        </p>


        {/* =========================
            LOGIN FORM
        ========================= */}

        <form
          className="admin-login-form"
          onSubmit={handleLogin}
        >

          {/* EMAIL */}

          <div className="admin-input-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="admin-input-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>


          {/* ERROR */}

          {error && (
            <p className="admin-error">
              {error}
            </p>
          )}


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >

            <LockKeyhole size={17} />

            {loading
              ? "Logging in..."
              : "Login"
            }

          </button>

        </form>


        <p className="admin-security">
          🔒 Secure admin access
        </p>

      </div>

    </div>
  );
}

export default AdminLogin;