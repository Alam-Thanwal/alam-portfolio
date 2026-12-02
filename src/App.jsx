import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import AdminDashboard from "./pages/AdminDashboard";
import AdminSkills from "./pages/AdminSkills";
import AdminProjects from "./pages/AdminProjects";
import AdminExperience from "./pages/AdminExperience";
import AdminLogin from "./pages/AdminLogin";
import AdminEducation from "./pages/AdminEducation";
import AdminAbout from "./pages/AdminAbout";

import "./App.css";

function Portfolio() {
  return (
    <div className="app">
      {/* LIQUID BACKGROUND */}
      <div className="liquid-background">
        <div className="liquid-blob blob-one"></div>
        <div className="liquid-blob blob-two"></div>
        <div className="liquid-blob blob-three"></div>
      </div>

      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC PORTFOLIO
        ========================= */}

        <Route
          path="/"
          element={<Portfolio />}
        />

        {/* =========================
            ADMIN LOGIN
        ========================= */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* =========================
            ADMIN LAYOUT
        ========================= */}

        <Route
          path="/admin"
          element={<AdminDashboard />}
        >

          {/* DASHBOARD */}

          <Route
            path="dashboard"
            element={
              <div className="admin-page-placeholder">
                <p>PRIVATE ADMIN AREA</p>

                <h1>
                  Welcome to your portfolio control center.
                </h1>

                <span>
                  Manage your portfolio content from one place.
                </span>
              </div>
            }
          />

          {/* PROFILE */}

          <Route
            path="profile"
            element={
              <div className="admin-page-placeholder">
                <p>PROFILE</p>

                <h1>
                  Profile Management
                </h1>

                <span>
                  Profile management will be available here.
                </span>
              </div>
            }
          />

          {/* ABOUT */}

          <Route
            path="about"
            element={<AdminAbout />}
          />

          {/* SKILLS */}

          <Route
            path="skills"
            element={<AdminSkills />}
          />

          {/* PROJECTS */}

          <Route
            path="projects"
            element={<AdminProjects />}
          />

          {/* EXPERIENCE */}

          <Route
            path="experience"
            element={<AdminExperience />}
          />

          {/* EDUCATION */}

          <Route
            path="education"
            element={<AdminEducation />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;