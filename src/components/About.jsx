import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowUpRight } from "lucide-react";
import "./About.css";
import API from "../api";

// const API_URL = `${import.meta.env.VITE_API_URL}/api/about`;

function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        setLoading(true);
        setError("");

        const response =await API.get("/about");

        setAbout(response.data);
      } catch (err) {
        console.error("Failed to fetch about:", err);

        setError("Unable to load about information.");
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  if (loading) {
    return (
      <section className="about-section" id="about">
        <div className="about-loading">
          Loading About...
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="about-section" id="about">
        <div className="about-error">
          {error}
        </div>
      </section>
    );
  }

  const title = about?.title || "I Turn Ideas Into Useful Web Experiences.";

  const highlightText = "Useful Web Experiences.";

  let titleMain = title;
  let titleHighlight = "";

  if (title.includes(highlightText)) {
    titleMain = title.replace(highlightText, "").trim();
    titleHighlight = highlightText;
  }

  return (
    <section className="about-section" id="about">

      {/* =========================
          SECTION HEADING
      ========================= */}

      <div className="section-heading">
        <span>01</span>

        <h2>About Me</h2>
      </div>


      {/* =========================
          ABOUT CONTENT
      ========================= */}

      <div className="about-layout">

        {/* =========================
            LEFT SIDE
        ========================= */}

        <div className="about-left">

          <p className="about-tag">
            {about?.intro || "WHO I AM"}
          </p>

          <h3 className="about-title">
            {titleMain}

            {titleHighlight && (
              <span>
                {titleHighlight}
              </span>
            )}
          </h3>

          <div className="about-line">
            <span></span>
          </div>

          {about?.role && (
            <p className="about-role">
              {about.role}
            </p>
          )}

        </div>


        {/* =========================
            RIGHT SIDE
        ========================= */}

        <div className="about-right">

          <div className="about-glass-card">

            {/* IMAGE */}

          {/* =========================
    PROFILE IMAGE
========================= */}

{about?.image && (
  <div className="about-image-wrapper">

    <div className="about-image-inner">
      <img
        src={about.image}
        alt="About profile"
        className="about-image"
      />
    </div>

    <div className="about-image-overlay">
      <span>PROFILE</span>

      <ArrowUpRight size={17} />
    </div>

  </div>
)}


            {/* DESCRIPTION */}

            <div className="about-copy">

              {about?.description && (
                <p>
                  {about.description}
                </p>
              )}

              {about?.paragraph && (
                <p>
                  {about.paragraph}
                </p>
              )}

            </div>


            {/* DETAILS */}

            {(about?.location || about?.availability) && (
              <div className="about-details">

                {about?.location && (
                  <div>
                    <span>LOCATION</span>
                    <strong>{about.location}</strong>
                  </div>
                )}

                {about?.availability && (
                  <div>
                    <span>STATUS</span>
                    <strong>{about.availability}</strong>
                  </div>
                )}

              </div>
            )}

          </div>


          {/* =========================
              STATS
          ========================= */}

          {about?.stats?.length > 0 && (
            <div className="about-stats">

              {about.stats.map((stat, index) => (
                <div
                  className="about-stat"
                  key={index}
                >
                  <span className="about-stat-number">
                    0{index + 1}
                  </span>

                  <strong>
                    {stat.value}
                  </strong>

                  <p>
                    {stat.label}
                  </p>
                </div>
              ))}

            </div>
          )}

        </div>

      </div>

    </section>
  );
}

export default About;