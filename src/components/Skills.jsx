import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./Skills.css";

const API_URL = `${import.meta.env.VITE_API_URL}/api/skills`;

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(0);

  const touchStart = useRef(null);

  /* =========================
     FETCH SKILLS
  ========================= */

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(API_URL);

        setSkills(response.data);
      } catch (error) {
        console.error(
          "Failed to fetch skills:",
          error
        );

        setError(
          "Unable to load skills right now."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  /* =========================
     RESPONSIVE ITEMS
  ========================= */

  const getItemsPerPage = () => {
    if (window.innerWidth <= 480) {
      return 1;
    }

    if (window.innerWidth <= 768) {
      return 4;
    }

    return 6;
  };

  const [itemsPerPage, setItemsPerPage] =
    useState(getItemsPerPage());

  /* =========================
     RESIZE
  ========================= */

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  /* =========================
     TOTAL PAGES
  ========================= */

  const totalPages = Math.ceil(
    skills.length / itemsPerPage
  );

  /* =========================
     NEXT
  ========================= */

  const nextPage = () => {
    if (totalPages <= 1) return;

    setCurrentPage((prev) =>
      prev + 1 >= totalPages
        ? 0
        : prev + 1
    );
  };

  /* =========================
     PREVIOUS
  ========================= */

  const previousPage = () => {
    if (totalPages <= 1) return;

    setCurrentPage((prev) =>
      prev - 1 < 0
        ? totalPages - 1
        : prev - 1
    );
  };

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
        nextPage();
      } else {
        previousPage();
      }
    }

    touchStart.current = null;
  };

  /* =========================
     KEYBOARD
  ========================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        nextPage();
      }

      if (event.key === "ArrowLeft") {
        previousPage();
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
     RESET PAGE
  ========================= */

  useEffect(() => {
    setCurrentPage(0);
  }, [itemsPerPage]);

  return (
    <section
      className="skills-section"
      id="skills"
    >
      {/* =========================
          HEADING
      ========================= */}

      <div className="section-heading">
        <span>02</span>
        <h2>Skills</h2>
      </div>

      {/* =========================
          INTRO
      ========================= */}

      <div className="skills-header">
        <h3>
          Tools I use to
          <span> build things.</span>
        </h3>

        <p>
          A practical set of technologies I use
          to create responsive frontend
          interfaces and full-stack web
          applications.
        </p>
      </div>

      {/* =========================
          LOADING
      ========================= */}

      {loading && (
        <div className="skills-message">
          Loading skills...
        </div>
      )}

      {/* =========================
          ERROR
      ========================= */}

      {!loading && error && (
        <div className="skills-message skills-error">
          {error}
        </div>
      )}

      {/* =========================
          EMPTY
      ========================= */}

      {!loading &&
        !error &&
        skills.length === 0 && (
          <div className="skills-message">
            No skills added yet.
          </div>
        )}

      {/* =========================
          SKILLS SLIDER
      ========================= */}

      {!loading &&
        !error &&
        skills.length > 0 && (
          <div className="skills-slider-wrapper">

            <div
              className="skills-slider"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="skills-track"
                style={{
                  transform: `translateX(-${
                    currentPage * 100
                  }%)`,
                }}
              >
                {Array.from(
                  { length: totalPages },
                  (_, pageIndex) => {
                    const pageSkills =
                      skills.slice(
                        pageIndex *
                          itemsPerPage,
                        pageIndex *
                          itemsPerPage +
                          itemsPerPage
                      );

                    return (
                      <div
                        className="skills-slide"
                        key={pageIndex}
                      >
                        <div className="skills-grid">
                          {pageSkills.map(
                            (skill) => (
                              <div
                                className="skill-card"
                                key={skill._id}
                              >
                                <div className="skill-icon">
                                  {skill.icon ||
                                    "✦"}
                                </div>

                                <h3>
                                  {skill.name}
                                </h3>

                                {skill.category && (
                                  <p>
                                    {
                                      skill.category
                                    }
                                  </p>
                                )}

                                {skill.level && (
                                  <span>
                                    {skill.level}
                                  </span>
                                )}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* =========================
                CONTROLS
            ========================= */}

            {totalPages > 1 && (
              <>
                <div className="skills-controls">

                  <button
                    type="button"
                    className="skills-arrow"
                    onClick={previousPage}
                    aria-label="Previous skills"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <div className="skills-dots">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => (
                        <button
                          key={index}
                          type="button"
                          className={`skills-dot ${
                            currentPage ===
                            index
                              ? "active"
                              : ""
                          }`}
                          onClick={() =>
                            setCurrentPage(
                              index
                            )
                          }
                          aria-label={`Go to skills page ${
                            index + 1
                          }`}
                        />
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    className="skills-arrow"
                    onClick={nextPage}
                    aria-label="Next skills"
                  >
                    <ArrowRight size={18} />
                  </button>

                </div>

                <div className="skills-counter">
                  <span>
                    {String(
                      currentPage + 1
                    ).padStart(2, "0")}
                  </span>

                  <div></div>

                  <span>
                    {String(
                      totalPages
                    ).padStart(2, "0")}
                  </span>
                </div>
              </>
            )}

          </div>
        )}
    </section>
  );
}

export default Skills;