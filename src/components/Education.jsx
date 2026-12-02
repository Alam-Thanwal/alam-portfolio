import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./Education.css";
import API from "../api";

// const API_URL = `${import.meta.env.VITE_API_URL}/api/education`;

function Education() {
  const [educations, setEducations] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const wheelLock = useRef(false);
  const touchStart = useRef(null);

  /* =========================
     FETCH EDUCATION
  ========================= */

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        setLoading(true);
        setError("");

        const response =await API.get("/education");

        setEducations(response.data);
      } catch (err) {
        console.error(
          "Failed to fetch education:",
          err
        );

        setError(
          "Unable to load education right now."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  /* =========================
     NEXT
  ========================= */

  const nextEducation = () => {
    setCurrentIndex((prevIndex) =>
      educations.length > 0
        ? (prevIndex + 1) % educations.length
        : 0
    );
  };

  /* =========================
     PREVIOUS
  ========================= */

  const previousEducation = () => {
    setCurrentIndex((prevIndex) =>
      educations.length > 0
        ? (prevIndex - 1 + educations.length) %
          educations.length
        : 0
    );
  };

  /* =========================
     MOUSE WHEEL
  ========================= */

  const handleWheel = (event) => {
    if (educations.length <= 1) {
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
      nextEducation();
    } else {
      previousEducation();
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
        nextEducation();
      }

      if (event.key === "ArrowLeft") {
        previousEducation();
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
        nextEducation();
      } else {
        previousEducation();
      }
    }

    touchStart.current = null;
  };

  return (
    <section
      className="education-section"
      id="education"
      onWheel={handleWheel}
    >
      {/* =========================
          HEADING
      ========================= */}

      <div className="section-heading">
        <span>05</span>
        <h2>Education</h2>
      </div>

      {/* =========================
          INTRO
      ========================= */}

      <div className="education-intro">
        <h3>
          My academic
          <span> journey.</span>
        </h3>

        <p>
          The education and learning experiences
          that helped build my technical foundation.
        </p>
      </div>

      {/* =========================
          LOADING
      ========================= */}

      {loading && (
        <div className="education-status">
          Loading education...
        </div>
      )}

      {/* =========================
          ERROR
      ========================= */}

      {!loading && error && (
        <div className="education-status education-error">
          {error}
        </div>
      )}

      {/* =========================
          EMPTY
      ========================= */}

      {!loading &&
        !error &&
        educations.length === 0 && (
          <div className="education-status">
            No education available yet.
          </div>
        )}

      {/* =========================
          EDUCATION SLIDER
      ========================= */}

      {!loading &&
        !error &&
        educations.length > 0 && (
          <div className="education-slider-wrapper">

            <div
              className="education-slider"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="education-track"
                style={{
                  transform: `translateX(-${
                    currentIndex * 100
                  }%)`,
                }}
              >
                {educations.map(
                  (education, index) => (
                    <article
                      className="education-slide"
                      key={education._id}
                    >
                      <div className="education-card">

                        {/* NUMBER */}

                        <div className="education-number">
                          {String(index + 1).padStart(
                            2,
                            "0"
                          )}
                        </div>

                        {/* CONTENT */}

                        <div className="education-content">

                          <div className="education-top">

                            <div>
                              <span className="education-degree">
                                {education.degree}
                              </span>

                              <h3>
                                {education.institution}
                              </h3>

                              {education.location && (
                                <p className="education-location">
                                  {education.location}
                                </p>
                              )}
                            </div>

                            <span className="education-dates">
                              {education.startYear}
                              {" — "}
                              {education.current
                                ? "Present"
                                : education.endYear}
                            </span>

                          </div>

                          {education.description && (
                            <p className="education-description">
                              {education.description}
                            </p>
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

            <div className="education-controls">

              <button
                type="button"
                className="education-arrow"
                onClick={previousEducation}
                aria-label="Previous education"
              >
                <ArrowLeft size={18} />
              </button>

              {/* DOTS */}

              <div className="education-dots">
                {educations.map(
                  (education, index) => (
                    <button
                      key={education._id}
                      type="button"
                      className={`education-dot ${
                        currentIndex === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setCurrentIndex(index)
                      }
                      aria-label={`Go to education ${
                        index + 1
                      }`}
                    />
                  )
                )}
              </div>

              <button
                type="button"
                className="education-arrow"
                onClick={nextEducation}
                aria-label="Next education"
              >
                <ArrowRight size={18} />
              </button>

            </div>

            {/* =========================
                COUNTER
            ========================= */}

            <div className="education-counter">

              <span>
                {String(
                  currentIndex + 1
                ).padStart(2, "0")}
              </span>

              <div className="education-counter-line"></div>

              <span>
                {String(
                  educations.length
                ).padStart(2, "0")}
              </span>

            </div>

          </div>
        )}
    </section>
  );
}

export default Education;