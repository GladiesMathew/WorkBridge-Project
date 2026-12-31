
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../Style.css";
import { useNavigate } from "react-router-dom";

function MyProjects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingProject, setEditingProject] = useState(null);
  const [saving, setSaving] = useState(false);

  const [editData, setEditData] = useState({
    title: "",
    description: "",
    category: "",
    skills: "",
    budget: "",
    deadline: ""
  });

  const fetchMyProjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/projects/myprojects", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const projectData = response.data.projects || response.data;
      setProjects(Array.isArray(projectData) ? projectData : []);
      setError("");

    } catch (error) {
      console.log(error.response?.data || error.message);
      setError(error.response?.data?.message || "Failed to load projects.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProjects();
  }, []);

  const handleEdit = (project) => {
    setEditingProject(project);

    setEditData({
      title: project.title,
      description: project.description,
      category: project.category,
      skills: project.skills.join(", "),
      budget: project.budget,
      deadline: new Date(project.deadline).toISOString().split("T")[0]
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const updatedData = {
        ...editData,
        skills: editData.skills.split(",").map(skill => skill.trim()).filter(Boolean),
        budget: Number(editData.budget)
      };

      const response = await API.put(
        `/projects/${editingProject._id}`,
        updatedData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert(response.data.message || "Project updated successfully!");
      setEditingProject(null);
      await fetchMyProjects();

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to update project.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingProject(null);
  };

  const handleComplete = async (projectId) => {
    const confirmComplete = window.confirm(
      "Are you sure this project is completed?"
    );

    if (!confirmComplete) return;

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const response = await API.put(
        `/projects/complete/${projectId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert(response.data.message || "Project completed successfully!");
      await fetchMyProjects();

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to complete project.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (projectId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await API.delete(
        `/projects/${projectId}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert(response.data.message || "Project deleted successfully!");

      setProjects(prev => prev.filter(project => project._id !== projectId));

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to delete project.");
    }
  };

  if (loading) {
    return (
      <div className="mp-loading">
        <div className="spinner-border text-primary"></div>
        <p>Loading your projects...</p>
      </div>
    );
  }

  return (
    <div className="my-projects-page">

      <div className="mp-header">
        <div>
          <span className="mp-eyebrow">CLIENT DASHBOARD</span>
          <h1>My Projects</h1>
          <p>Manage and track all the projects you have posted.</p>
        </div>

        <div className="mp-total">
          <span>Total Projects</span>
          <strong>{projects.length}</strong>
        </div>
      </div>

      {error && <div className="mp-error">{error}</div>}

      {editingProject && (
        <div className="mp-edit-container">

          <div className="mp-edit-heading">
            <div>
              <span className="mp-eyebrow">PROJECT SETTINGS</span>
              <h2>Edit Project</h2>
              <p>Update your project information below.</p>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="mp-edit-form">

            <div className="mp-form-group">
              <label>Project Title</label>
              <input
                type="text"
                name="title"
                value={editData.title}
                onChange={handleEditChange}
                required
              />
            </div>

            <div className="mp-form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={editData.description}
                onChange={handleEditChange}
                rows="4"
                required
              />
            </div>

            <div className="mp-form-group">
              <label>Category</label>
              <select
                name="category"
                value={editData.category}
                onChange={handleEditChange}
                required
              >
                <option value="Web Development">Web Development</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Content Writing">Content Writing</option>
                <option value="Mobile Development">Mobile Development</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Data Entry">Data Entry</option>
              </select>
            </div>

            <div className="mp-form-group">
              <label>Required Skills</label>
              <input
                type="text"
                name="skills"
                value={editData.skills}
                onChange={handleEditChange}
                placeholder="React, JavaScript, CSS"
                required
              />
            </div>

            <div className="mp-form-row">
              <div className="mp-form-group">
                <label>Budget (₹)</label>
                <input
                  type="number"
                  name="budget"
                  value={editData.budget}
                  onChange={handleEditChange}
                  min="1"
                  required
                />
              </div>

              <div className="mp-form-group">
                <label>Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={editData.deadline}
                  onChange={handleEditChange}
                  required
                />
              </div>
            </div>

            <div className="mp-edit-actions">
              <button type="submit" className="mp-btn mp-btn-primary" disabled={saving}>
                {saving ? "Updating..." : "Save Changes"}
              </button>

              <button
                type="button"
                className="mp-btn mp-btn-light"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="mp-empty">
          <h3>No projects yet</h3>
          <p>You haven't posted any projects. Start by creating your first project.</p>
          <button
            className="mp-btn mp-btn-primary"
            onClick={() => navigate("/post-project")}
          >
            Post a Project
          </button>
        </div>
      ) : (

        <div className="my-projects-grid">

          {projects.map((project) => (

            <div className="my-project-card" key={project._id}>

              <div className="mp-card-top">
                <span className="mp-category">{project.category}</span>

                <span className={`mp-status mp-status-${project.status}`}>
                  {project.status.replace("-", " ")}
                </span>
              </div>

              <h2>{project.title}</h2>

              <p className="mp-description">
                {project.description}
              </p>

              <div className="mp-details">

                <div className="mp-detail-item">
                  <span>Budget</span>
                  <strong>₹{Number(project.budget).toLocaleString("en-IN")}</strong>
                </div>

                <div className="mp-detail-item">
                  <span>Deadline</span>
                  <strong>{new Date(project.deadline).toLocaleDateString()}</strong>
                </div>

              </div>

              <div className="mp-skills">
                <span>Required Skills</span>
                <div className="mp-skill-list">
                  {project.skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="mp-card-actions">

                {project.status === "open" && (
                  <button
                    className="mp-btn mp-btn-primary"
                    onClick={() => handleEdit(project)}
                    disabled={saving}
                  >
                    Edit Project
                  </button>
                )}

                <button
                  className="mp-btn mp-btn-outline"
                  onClick={() => navigate(`/view-proposals/${project._id}`)}
                >
                  View Proposals
                </button>

                {project.status === "in-progress" && (
                  project.deliverySubmitted ? (
                    <button
                      className="mp-btn mp-btn-success"
                      onClick={() => handleComplete(project._id)}
                      disabled={saving}
                    >
                      {saving ? "Please wait..." : "Confirm Completion"}
                    </button>
                  ) : (
                    <p className="mp-waiting">
                      Waiting for freelancer to submit project delivery.
                    </p>
                  )
                )}

                {project.status === "completed" && (
                  <button
                    className="mp-btn mp-btn-success"
                    onClick={() => navigate(`/give-review/${project._id}`)}
                  >
                    Give Review
                  </button>
                )}

                <button
                  className="mp-btn mp-btn-danger"
                  onClick={() => handleDelete(project._id)}
                  disabled={saving}
                >
                  Delete Project
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default MyProjects;
