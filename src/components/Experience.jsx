import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./Experience.css";
import API from "../api";

// const API_URL = `${import.meta.env.VITE_API_URL}/api/experiences`;

function Experience() {
  const [experiences, setExperiences] =
    useState([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const wheelLock = useRef(false);
  const touchStart = useRef(null);

  /* =========================
     FETCH EXPERIENCE
  ========================= */

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setLoading(true);
        setError("");

        const response =await API.get("/experiences");

        setExperiences(response.data);
      } catch (err) {
        console.error(
          "Failed to fetch experiences:",
          err
        );

        setError(
          "Unable to load experience right now."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchExperiences();
  }, []);

  /* =========================
     NEXT
  ========================= */

  const nextExperience = () => {
    setCurrentIndex((prevIndex) =>
      experiences.length > 0
        ? (prevIndex + 1) %
          experiences.length
        : 0
    );
  };

  /* =========================
     PREVIOUS
  ========================= */

  const previousExperience = () => {
    setCurrentIndex((prevIndex) =>
      experiences.length > 0
        ? (prevIndex - 1 +
            experiences.length) %
          experiences.length
        : 0
    );
  };

  /* =========================
     MOUSE WHEEL
  ========================= */

  const handleWheel = (event) => {
    if (experiences.length <= 1) {
      return;
    }

    if (wheelLock.current) {
      event.preventDefault();
      return;
    }

    if (Math.abs(event.deltaY) < 15) {
      return;
    }

    event.preventDefault();

    wheelLock.current = true;

    if (event.deltaY > 0) {
      nextExperience();
    } else {
      previousExperience();
    }

    setTimeout(() => {
      wheelLock.current = false;
    }, 700);
  };

  /* =========================
     KEYBOARD
  ========================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        nextExperience();
      }

      if (event.key === "ArrowLeft") {
        previousExperience();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  });

  /* =========================
     TOUCH START
  ========================= */

  const handleTouchStart = (event) => {
    touchStart.current =
      event.touches[0].clientX;
  };

  /* =========================
     TOUCH END
  ========================= */

  const handleTouchEnd = (event) => {
    if (touchStart.current === null) {
      return;
    }

    const touchEnd =
      event.changedTouches[0].clientX;

    const difference =
      touchStart.current - touchEnd;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextExperience();
      } else {
        previousExperience();
      }
    }

    touchStart.current = null;
  };

  return (
    <section
      className="experience-section"
      id="experience"
      onWheel={handleWheel}
    >
      {/* =========================
          HEADING
      ========================= */}

      <div className="section-heading">
        <span>04</span>
        <h2>Experience</h2>
      </div>

      {/* =========================
          INTRO
      ========================= */}

      <div className="experience-intro">
        <h3>
          Where I've
          <span> worked.</span>
        </h3>

        <p>
          My professional experience,
          responsibilities and the technologies
          I've worked with along the way.
        </p>
      </div>

      {/* =========================
          LOADING
      ========================= */}

      {loading && (
        <div className="experience-status">
          Loading experience...
        </div>
      )}

      {/* =========================
          ERROR
      ========================= */}

      {!loading && error && (
        <div className="experience-status experience-error">
          {error}
        </div>
      )}

      {/* =========================
          EMPTY
      ========================= */}

      {!loading &&
        !error &&
        experiences.length === 0 && (
          <div className="experience-status">
            No experience available yet.
          </div>
        )}

      {/* =========================
          EXPERIENCE SLIDER
      ========================= */}

      {!loading &&
        !error &&
        experiences.length > 0 && (
          <div className="experience-slider-wrapper">

            <div
              className="experience-slider"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >

              <div
                className="experience-track"
                style={{
                  transform: `translateX(-${
                    currentIndex * 100
                  }%)`,
                }}
              >

                {experiences.map(
                  (experience, index) => (
                    <article
                      className="experience-slide"
                      key={experience._id}
                    >

                      <div className="experience-card">

                        {/* NUMBER */}

                        <div className="experience-number">
                          {String(index + 1).padStart(
                            2,
                            "0"
                          )}
                        </div>

                        {/* CONTENT */}

                        <div className="experience-content">

                          <div className="experience-top">

                            <div>
                              <span className="experience-role">
                                {experience.role}
                              </span>

                              <h3>
                                {experience.company}
                              </h3>

                              {experience.location && (
                                <p className="experience-location">
                                  {experience.location}
                                </p>
                              )}
                            </div>

                            <span className="experience-dates">
                              {experience.startDate}
                              {" — "}
                              {experience.current
                                ? "Present"
                                : experience.endDate}
                            </span>

                          </div>

                          <p className="experience-description">
                            {experience.description}
                          </p>

                          {experience.technologies
                            ?.length > 0 && (
                            <div className="experience-tech">

                              {experience.technologies.map(
                                (
                                  technology,
                                  techIndex
                                ) => (
                                  <span
                                    key={`${experience._id}-${techIndex}`}
                                  >
                                    {technology}
                                  </span>
                                )
                              )}

                            </div>
                          )}

                        </div>

                      </div>

                    </article>
                  )
                )}

              </div>

            </div>

            {/* =========================
                CONTROLS
            ========================= */}

            <div className="experience-controls">

              <button
                type="button"
                className="experience-arrow"
                onClick={
                  previousExperience
                }
                aria-label="Previous experience"
              >
                <ArrowLeft size={18} />
              </button>

              {/* DOTS */}

              <div className="experience-dots">

                {experiences.map(
                  (experience, index) => (
                    <button
                      key={experience._id}
                      type="button"
                      className={`experience-dot ${
                        currentIndex === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setCurrentIndex(index)
                      }
                      aria-label={`Go to experience ${
                        index + 1
                      }`}
                    />
                  )
                )}

              </div>

              <button
                type="button"
                className="experience-arrow"
                onClick={nextExperience}
                aria-label="Next experience"
              >
                <ArrowRight size={18} />
              </button>

            </div>

            {/* =========================
                COUNTER
            ========================= */}

            <div className="experience-counter">

              <span>
                {String(
                  currentIndex + 1
                ).padStart(2, "0")}
              </span>

              <div className="experience-counter-line"></div>

              <span>
                {String(
                  experiences.length
                ).padStart(2, "0")}
              </span>

            </div>

          </div>
        )}
    </section>
  );
}

export default Experience;