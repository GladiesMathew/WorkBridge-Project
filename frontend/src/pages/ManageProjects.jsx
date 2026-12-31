
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../Style.css";

function ManageProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [deletingId, setDeletingId] = useState(null);

    const fetchProjects = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/admin/projects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProjects(response.data.projects);
        } catch (error) {
            console.log("Fetch Projects Error:", error);
            alert(error.response?.data?.message || "Failed to fetch projects");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleDelete = async (projectId, title) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${title}"?`
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(projectId);

            const token = localStorage.getItem("token");

            const response = await API.delete(
                `/admin/projects/${projectId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProjects(previous =>
                previous.filter(project => project._id !== projectId)
            );

            alert(response.data.message);

        } catch (error) {
            console.log("Delete Project Error:", error);
            alert(error.response?.data?.message || "Failed to delete project");
        } finally {
            setDeletingId(null);
        }
    };

    const filteredProjects = projects.filter(project => {
        const matchesSearch = project.title
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            filterStatus === "all" || project.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return <h2>Loading Projects...</h2>;
    }

    return (
        <div className="manage-projects-page">

            <div className="manage-projects-header">
                <div>
                    <h1>Manage Projects</h1>
                    <p>Manage all projects posted on WorkBridge</p>
                </div>

                <div className="projects-total">
                    <span>Total Projects</span>
                    <h2>{projects.length}</h2>
                </div>
            </div>

            <div className="projects-summary">
                <div className="project-summary-card">
                    <h3>{projects.filter(p => p.status === "open").length}</h3>
                    <p>Open</p>
                </div>

                <div className="project-summary-card">
                    <h3>{projects.filter(p => p.status === "in-progress").length}</h3>
                    <p>In Progress</p>
                </div>

                <div className="project-summary-card">
                    <h3>{projects.filter(p => p.status === "completed").length}</h3>
                    <p>Completed</p>
                </div>

                <div className="project-summary-card">
                    <h3>{projects.filter(p => p.status === "cancelled").length}</h3>
                    <p>Cancelled</p>
                </div>
            </div>

            <div className="projects-table-container">

                <div className="projects-table-heading">
                    <h2>All Projects</h2>

                    <div className="projects-filters">
                        <input
                            type="text"
                            placeholder="Search project title..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="open">Open</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="projects-table-scroll">
                    <table className="projects-table">
                        <thead>
                            <tr>
                                <th>Project</th>
                                <th>Client</th>
                                <th>Category</th>
                                <th>Budget</th>
                                <th>Status</th>
                                <th>Posted Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProjects.map(project => (
                                <tr key={project._id}>
                                    <td>
                                        <strong>{project.title}</strong>
                                    </td>

                                    <td>
                                        {project.client?.name || "Unknown"}
                                    </td>

                                    <td>{project.category}</td>

                                    <td>₹{project.budget}</td>

                                    <td>
                                        <span className={`project-status ${project.status}`}>
                                            {project.status}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(project.createdAt).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <button
                                            className="project-delete-btn"
                                            onClick={() => handleDelete(project._id, project.title)}
                                            disabled={deletingId === project._id}
                                        >
                                            {deletingId === project._id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredProjects.length === 0 && (
                        <p className="projects-empty">No projects found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ManageProjects;
