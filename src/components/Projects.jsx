
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import "./Projects.css";
import API from "../api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PROJECTS
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/projects");

        const projectsData = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.projects)
            ? response.data.projects
            : [];

        setProjects(projectsData);
      } catch (err) {
        console.error("Failed to fetch projects:", err);
        setError("Unable to load projects right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // NEXT PROJECT
  const nextProject = () => {
    setCurrentIndex((prevIndex) =>
      projects.length > 0
        ? (prevIndex + 1) % projects.length
        : 0
    );
  };

  // PREVIOUS PROJECT
  const previousProject = () => {
    setCurrentIndex((prevIndex) =>
      projects.length > 0
        ? (prevIndex - 1 + projects.length) % projects.length
        : 0
    );
  };

  // KEYBOARD NAVIGATION
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") nextProject();
      if (event.key === "ArrowLeft") previousProject();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [projects.length]);

  // TOUCH / SWIPE
  const [touchStart, setTouchStart] = useState(null);

  const handleTouchStart = (event) => {
    setTouchStart(event.touches[0].clientX);
  };

  const handleTouchEnd = (event) => {
    if (touchStart === null) return;

    const touchEnd = event.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextProject();
      } else {
        previousProject();
      }
    }

    setTouchStart(null);
  };

  return (
    <section className="projects-section" id="projects">

      {/* SECTION HEADING */}
      <div className="section-heading">
        <span>03</span>
        <h2>Selected Work</h2>
      </div>

      {/* INTRO */}
      <div className="projects-intro">
        <h3>
          Things I've
          <span> built.</span>
        </h3>

        <p>
          A selection of projects where I combined
          design, frontend development and backend
          functionality to solve practical problems.
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="projects-status">
          Loading projects...
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="projects-status projects-error">
          {error}
        </div>
      )}

      {/* EMPTY */}
      {!loading && !error && projects.length === 0 && (
        <div className="projects-status">
          No projects available yet.
        </div>
      )}

      {/* PROJECT SLIDER */}
      {!loading && !error && projects.length > 0 && (
        <div className="projects-slider-wrapper">

          <div
            className="projects-slider"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="projects-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <article
                  className="project-slide"
                  key={project._id || index}
                >
                  <div className="project-card">

                    <div className="project-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="project-main">

                      {/* CONTENT */}
                      <div className="project-content">

                        <div className="project-meta">
                          <span className="project-category">
                            {Array.isArray(project.techStack) &&
                            project.techStack.length > 0
                              ? project.techStack
                                  .slice(0, 3)
                                  .join(" / ")
                                  .toUpperCase()
                              : "PROJECT"}
                          </span>

                          {project.featured && (
                            <span className="project-featured">
                              Featured
                            </span>
                          )}
                        </div>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                          {project.description}
                        </p>

                        {/* TECH STACK */}
                        {Array.isArray(project.techStack) &&
                          project.techStack.length > 0 && (
                            <div className="project-tech">
                              {project.techStack.map((tech, techIndex) => (
                                <span key={`${project._id}-${techIndex}`}>
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                        {/* LINKS */}
                        {(project.liveUrl || project.githubUrl) && (
                          <div className="project-links">

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="project-link"
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight size={17} />
                              </a>
                            )}

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="project-link"
                              >
                                <span>GitHub</span>
                                <ArrowUpRight size={17} />
                              </a>
                            )}

                          </div>
                        )}
                      </div>

                      {/* IMAGE */}
                      {project.image && (
                        <div className="project-image-wrapper">
                          <img
                            src={project.image}
                            alt={project.title || "Project preview"}
                            className="project-image"
                            loading="lazy"
                          />
                        </div>
                      )}

                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* SLIDER CONTROLS */}
          {projects.length > 1 && (
            <div className="projects-controls">

              <button
                type="button"
                className="project-arrow"
                onClick={previousProject}
                aria-label="Previous project"
              >
                <ArrowLeft size={18} />
              </button>

              <div className="project-dots">
                {projects.map((project, index) => (
                  <button
                    key={project._id || index}
                    type="button"
                    className={`project-dot ${
                      currentIndex === index ? "active" : ""
                    }`}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to project ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="project-arrow"
                onClick={nextProject}
                aria-label="Next project"
              >
                <ArrowRight size={18} />
              </button>

            </div>
          )}

          {/* PROJECT COUNTER */}
          {projects.length > 1 && (
            <div className="project-counter">
              <span>
                {String(currentIndex + 1).padStart(2, "0")}
              </span>

              <div className="project-counter-line"></div>

              <span>
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>
          )}

        </div>
      )}

    </section>
  );
}

export default Projects;
