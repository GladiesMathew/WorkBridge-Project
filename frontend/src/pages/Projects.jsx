import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function Projects() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch projects from MongoDB
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await API.get("/projects");

        setProjects(response.data.projects || response.data);

      } catch (error) {
        console.log(error.response?.data || error.message);

        setError(
          error.response?.data?.message || "Failed to load projects."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Search and category filtering
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || project.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading projects...</h2>;
  }

  return (
    <div style={styles.page}>

      <div style={styles.header}>
        <h1>Find Projects</h1>
        <p>Discover exciting projects and work with great clients.</p>
      </div>

      {/* Search and Category Filter */}
      <div style={styles.filterSection}>

        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="All">All Categories</option>
          <option value="Web Development">Web Development</option>
          <option value="Design">Design</option>
          <option value="Writing">Writing</option>
          <option value="Mobile Development">Mobile Development</option>
        </select>

      </div>

      {/* Project Cards */}
      {error && <p>{error}</p>}

      <div style={styles.projectGrid}>

        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (

            <div key={project._id} style={styles.card}>

              <span style={styles.category}>
                {project.category}
              </span>

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <h3>Budget: ₹{project.budget}</h3>

              <div style={styles.skills}>
                {project.skills.map((skill) => (
                  <span key={skill} style={styles.skill}>
                    {skill}
                  </span>
                ))}
              </div>

              {/* View Details Navigation */}
              <button
                style={styles.button}
                onClick={() =>
                  navigate(`/project-details/${project._id}`)
                }
              >
                View Details
              </button>

            </div>

          ))
        ) : (
          <p>No projects found.</p>
        )}

      </div>

    </div>
  );
}

const styles = {
  page: {
    padding: "60px 8%",
    minHeight: "70vh",
    background: "#f5f9fc"
  },

  header: {
    textAlign: "center",
    marginBottom: "40px"
  },

  filterSection: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
    marginBottom: "40px"
  },

  search: {
    padding: "13px",
    width: "300px",
    border: "1px solid #ccc",
    borderRadius: "8px"
  },

  select: {
    padding: "13px",
    border: "1px solid #ccc",
    borderRadius: "8px"
  },

  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px"
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.08)"
  },

  category: {
    color: "#2587bd",
    fontWeight: "bold"
  },

  skills: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    margin: "15px 0"
  },

  skill: {
    background: "#e8f3fa",
    padding: "6px 10px",
    borderRadius: "5px",
    fontSize: "13px"
  },

  button: {
    background: "#2587bd",
    color: "white",
    border: "none",
    padding: "11px 20px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default Projects;
