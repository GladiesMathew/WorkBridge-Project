
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const FindWork = () => {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filter states
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [skills, setSkills] = useState("");
    const [minBudget, setMinBudget] = useState("");
    const [maxBudget, setMaxBudget] = useState("");

    const categories = [
        "Web Development",
        "Graphic Design",
        "Content Writing",
        "Mobile Development",
        "Digital Marketing",
        "Data Entry"
    ];

    // Fetch projects
    const fetchProjects = async (filters = {}) => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/projects", {
                params: filters
            });

            setProjects(response.data.projects || []);

        } catch (err) {
            console.error("Error fetching projects:", err);

            setError(
                err.response?.data?.message ||
                "Unable to fetch projects. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // Load all projects initially
    useEffect(() => {
        fetchProjects();
    }, []);

    // Apply filters
    const handleSearch = (e) => {
        e.preventDefault();

        const filters = {};

        if (search.trim()) {
            filters.search = search.trim();
        }

        if (category !== "All") {
            filters.category = category;
        }

        if (skills.trim()) {
            filters.skills = skills.trim();
        }

        if (minBudget !== "") {
            filters.minBudget = minBudget;
        }

        if (maxBudget !== "") {
            filters.maxBudget = maxBudget;
        }

        fetchProjects(filters);
    };

    // Reset filters
    const handleReset = () => {
        setSearch("");
        setCategory("All");
        setSkills("");
        setMinBudget("");
        setMaxBudget("");

        fetchProjects();
    };

    return (
        <div className="container py-5">

            {/* Page Heading */}
            <div className="text-center mb-5">
                <h2 className="fw-bold" style={{ color: "#2c6e91" }}>
                    Find Work
                </h2>

                <p className="text-muted">
                    Explore projects and find opportunities that match your skills.
                </p>
            </div>

            {/* Search and Filters */}
            <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-4">

                    <form onSubmit={handleSearch}>

                        <div className="row g-3">

                            {/* Search */}
                            <div className="col-md-12">
                                <label className="form-label fw-semibold">
                                    Search Projects
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search by project title or description..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            {/* Category */}
                            <div className="col-md-4">
                                <label className="form-label fw-semibold">
                                    Category
                                </label>

                                <select
                                    className="form-select"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="All">All Categories</option>

                                    {categories.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Skills */}
                            <div className="col-md-8">
                                <label className="form-label fw-semibold">
                                    Required Skills
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Example: React, Node.js, MongoDB"
                                    value={skills}
                                    onChange={(e) => setSkills(e.target.value)}
                                />

                                <small className="text-muted">
                                    Separate multiple skills using commas.
                                </small>
                            </div>

                            {/* Minimum Budget */}
                            <div className="col-md-4">
                                <label className="form-label fw-semibold">
                                    Minimum Budget (₹)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    className="form-control"
                                    placeholder="Minimum budget"
                                    value={minBudget}
                                    onChange={(e) => setMinBudget(e.target.value)}
                                />
                            </div>

                            {/* Maximum Budget */}
                            <div className="col-md-4">
                                <label className="form-label fw-semibold">
                                    Maximum Budget (₹)
                                </label>

                                <input
                                    type="number"
                                    min="0"
                                    className="form-control"
                                    placeholder="Maximum budget"
                                    value={maxBudget}
                                    onChange={(e) => setMaxBudget(e.target.value)}
                                />
                            </div>

                            {/* Buttons */}
                            <div className="col-md-4 d-flex align-items-end gap-2">

                                <button
                                    type="submit"
                                    className="btn text-white flex-fill"
                                    style={{ backgroundColor: "#2c6e91" }}
                                    disabled={loading}
                                >
                                    Search
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary flex-fill"
                                    onClick={handleReset}
                                >
                                    Reset
                                </button>

                            </div>

                        </div>

                    </form>
                </div>
            </div>

            {/* Project Count */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0">
                    Available Projects
                </h5>

                <span className="badge bg-primary">
                    {projects.length} Projects
                </span>
            </div>

            {/* Loading */}
            {loading && (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                    <p className="mt-2 text-muted">
                        Loading projects...
                    </p>
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* No Projects */}
            {!loading && !error && projects.length === 0 && (
                <div className="text-center py-5">
                    <h5 className="text-muted">
                        No projects found
                    </h5>

                    <p className="text-muted">
                        Try changing your search or filters.
                    </p>
                </div>
            )}

            {/* Project Cards */}
            {!loading && !error && projects.length > 0 && (
                <div className="row g-4">

                    {projects.map((project) => (
                        <div className="col-lg-6" key={project._id}>

                            <div className="card h-100 shadow-sm border-0">

                                <div className="card-body p-4">

                                    <div className="d-flex justify-content-between align-items-start mb-3">

                                        <span
                                            className="badge"
                                            style={{
                                                backgroundColor: "#e8f2f7",
                                                color: "#2c6e91"
                                            }}
                                        >
                                            {project.category}
                                        </span>

                                        <span className="badge bg-success">
                                            Open
                                        </span>

                                    </div>

                                    <h5 className="fw-bold mb-2">
                                        {project.title}
                                    </h5>

                                    <p className="text-muted">
                                        {project.description?.length > 180
                                            ? project.description.substring(0, 180) + "..."
                                            : project.description}
                                    </p>

                                    <hr />

                                    <div className="row g-3 mb-3">

                                        <div className="col-6">
                                            <small className="text-muted">
                                                Budget
                                            </small>

                                            <h6 className="fw-bold text-success">
                                                ₹{Number(project.budget).toLocaleString("en-IN")}
                                            </h6>
                                        </div>

                                        <div className="col-6">
                                            <small className="text-muted">
                                                Deadline
                                            </small>

                                            <h6 className="fw-semibold">
                                                {new Date(project.deadline).toLocaleDateString("en-IN")}
                                            </h6>
                                        </div>

                                    </div>

                                    {/* Skills */}
                                    <div className="mb-3">
                                        <small className="fw-semibold">
                                            Required Skills
                                        </small>

                                        <div className="d-flex flex-wrap gap-2 mt-2">

                                            {project.skills?.map((skill, index) => (
                                                <span
                                                    key={index}
                                                    className="badge bg-light text-dark border"
                                                >
                                                    {skill}
                                                </span>
                                            ))}

                                        </div>
                                    </div>

                                    {/* Client */}
                                    <div className="mb-3">
                                        <small className="text-muted">
                                            Posted by
                                        </small>

                                        <p className="fw-semibold mb-0">
                                            {project.client?.name || "Client"}
                                        </p>
                                    </div>

                                    {/* Details Button */}
                                    <button
                                        className="btn w-100 text-white"
                                        style={{ backgroundColor: "#2c6e91" }}
                                        onClick={() =>
                                            navigate(`/project-details/${project._id}`)
                                        }
                                    >
                                        View Project Details
                                    </button>

                                </div>
                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
};

export default FindWork;
