
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function ProjectDetails() {
    const { id } = useParams();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        coverLetter: "",
        proposedBudget: "",
        deliveryTime: ""
    });

    // FETCH PROJECT DETAILS
    useEffect(() => {
        const fetchProject = async () => {
            try {
                const response = await API.get(`/projects/${id}`);

                setProject(response.data.project || response.data);

            } catch (error) {
                console.log(error.response?.data || error.message);

                setError(
                    error.response?.data?.message ||
                    "Failed to load project details."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [id]);

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // SUBMIT PROPOSAL
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);
            setMessage("");

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/proposals",
                {
                    project: id,
                    coverLetter: formData.coverLetter,
                    proposedBudget: Number(formData.proposedBudget),
                    deliveryTime: Number(formData.deliveryTime)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
                response.data.message ||
                "Proposal submitted successfully!"
            );

            setShowForm(false);

            setFormData({
                coverLetter: "",
                proposedBudget: "",
                deliveryTime: ""
            });

        } catch (error) {
            console.log(error.response?.data || error.message);

            setMessage(
                error.response?.data?.error ||
                error.response?.data?.message ||
                "Proposal submission failed."
            );

        } finally {
            setSubmitting(false);
        }
    };

    // LOADING
    if (loading) {
        return (
            <div className="container text-center py-5">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3 text-dark">
                    Loading project details...
                </p>
            </div>
        );
    }

    // ERROR
    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    // PROJECT NOT FOUND
    if (!project) {
        return (
            <div className="container py-5 text-center">
                <h3 className="text-dark">Project not found.</h3>
            </div>
        );
    }

    return (
        <div
            className="project-details-page"
            style={{
                backgroundColor: "#f5f8fb",
                minHeight: "100vh",
                padding: "45px 15px"
            }}
        >

            <div
                className="project-details-container"
                style={{
                    maxWidth: "900px",
                    margin: "0 auto",
                    backgroundColor: "#ffffff",
                    padding: "35px",
                    borderRadius: "12px",
                    boxShadow: "0 4px 18px rgba(0,0,0,0.07)"
                }}
            >

                {/* CATEGORY */}
                <span
                    className="details-category"
                    style={{
                        display: "inline-block",
                        backgroundColor: "#e8f2f7",
                        color: "#2c6e91",
                        padding: "7px 14px",
                        borderRadius: "20px",
                        fontWeight: "600",
                        marginBottom: "15px"
                    }}
                >
                    {project.category}
                </span>

                {/* PROJECT TITLE */}
                <h1
                    style={{
                        color: "#172b3a",
                        fontWeight: "700",
                        fontSize: "30px",
                        marginBottom: "25px"
                    }}
                >
                    {project.title}
                </h1>

                {/* DESCRIPTION */}
                <div className="mb-4">
                    <h4
                        style={{
                            color: "#263445",
                            fontWeight: "700",
                            marginBottom: "12px"
                        }}
                    >
                        Project Description
                    </h4>

                    <p
                        style={{
                            color: "#495057",
                            lineHeight: "1.8",
                            fontSize: "15px"
                        }}
                    >
                        {project.description}
                    </p>
                </div>

                {/* REQUIRED SKILLS */}
                <div className="mb-4">
                    <h4
                        style={{
                            color: "#263445",
                            fontWeight: "700",
                            marginBottom: "12px"
                        }}
                    >
                        Required Skills
                    </h4>

                    <div className="details-skills d-flex flex-wrap gap-2">

                        {project.skills?.map((skill, index) => (
                            <span
                                key={index}
                                style={{
                                    backgroundColor: "#eef2f5",
                                    color: "#263445",
                                    padding: "7px 13px",
                                    borderRadius: "6px",
                                    fontSize: "13px",
                                    fontWeight: "500"
                                }}
                            >
                                {skill}
                            </span>
                        ))}

                    </div>
                </div>

                {/* PROJECT INFORMATION */}
                <div
                    className="details-info"
                    style={{
                        backgroundColor: "#f8fafc",
                        padding: "22px",
                        borderRadius: "10px",
                        marginTop: "25px"
                    }}
                >

                    <div className="row g-3">

                        <div className="col-md-6">
                            <small className="text-secondary">
                                Project Budget
                            </small>

                            <h5 className="fw-bold text-success mt-1">
                                ₹{Number(project.budget).toLocaleString("en-IN")}
                            </h5>
                        </div>

                        <div className="col-md-6">
                            <small className="text-secondary">
                                Deadline
                            </small>

                            <h6
                                className="fw-semibold mt-1"
                                style={{ color: "#263445" }}
                            >
                                {new Date(project.deadline).toLocaleDateString("en-IN")}
                            </h6>
                        </div>

                        <div className="col-md-6">
                            <small className="text-secondary">
                                Project Status
                            </small>

                            <h6
                                className="fw-semibold mt-1"
                                style={{ color: "#263445" }}
                            >
                                {project.status}
                            </h6>
                        </div>

                        <div className="col-md-6">
                            <small className="text-secondary">
                                Posted By
                            </small>

                            <h6
                                className="fw-semibold mt-1"
                                style={{ color: "#263445" }}
                            >
                                {project.client?.name || "Client"}
                            </h6>
                        </div>

                    </div>
                </div>

                {/* SUCCESS OR ERROR MESSAGE */}
                {message && (
                    <div className="alert alert-info mt-4">
                        {message}
                    </div>
                )}

                {/* APPLY BUTTON - FREELANCER ONLY */}
                {project.status === "open" &&
                    user.role === "freelancer" && (

                    <div className="mt-4">

                        {!showForm && (
                            <button
                                type="button"
                                className="btn text-white px-4 py-2"
                                style={{
                                    backgroundColor: "#2c6e91",
                                    borderRadius: "7px",
                                    fontWeight: "600"
                                }}
                                onClick={() => {
                                    setMessage("");
                                    setShowForm(true);
                                }}
                            >
                                Apply for Project
                            </button>
                        )}

                        {/* PROPOSAL FORM */}
                        {showForm && (

                            <div className="proposal-form-card">

                                <div className="proposal-form-header">
                                    <h2>Submit Your Proposal</h2>

                                    <p>
                                        Tell the client why you are the right
                                        person for this project.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit}>

                                    {/* COVER LETTER */}
                                    <div className="proposal-field">

                                        <label htmlFor="coverLetter">
                                            Cover Letter <span>*</span>
                                        </label>

                                        <textarea
                                            id="coverLetter"
                                            name="coverLetter"
                                            value={formData.coverLetter}
                                            onChange={handleChange}
                                            placeholder="Introduce yourself, explain your experience, and describe how you will complete this project..."
                                            rows="6"
                                            minLength="20"
                                            maxLength="1000"
                                            required
                                        />

                                        <small>
                                            Explain your skills, experience
                                            and approach to this project.
                                        </small>

                                        <div className="letter-count">
                                            {formData.coverLetter.length}/1000 characters
                                        </div>

                                    </div>

                                    {/* BUDGET AND DELIVERY */}
                                    <div className="proposal-input-row">

                                        <div className="proposal-field">

                                            <label htmlFor="proposedBudget">
                                                Proposed Budget (₹) <span>*</span>
                                            </label>

                                            <input
                                                id="proposedBudget"
                                                type="number"
                                                name="proposedBudget"
                                                value={formData.proposedBudget}
                                                onChange={handleChange}
                                                placeholder="Enter your amount"
                                                min="1"
                                                required
                                            />

                                            <small>
                                                Your expected payment for this project.
                                            </small>

                                        </div>

                                        <div className="proposal-field">

                                            <label htmlFor="deliveryTime">
                                                Delivery Time (Days) <span>*</span>
                                            </label>

                                            <input
                                                id="deliveryTime"
                                                type="number"
                                                name="deliveryTime"
                                                value={formData.deliveryTime}
                                                onChange={handleChange}
                                                placeholder="Example: 10"
                                                min="1"
                                                required
                                            />

                                            <small>
                                                How many days you need to finish.
                                            </small>

                                        </div>

                                    </div>

                                    {/* FORM BUTTONS */}
                                    <div className="proposal-form-buttons">

                                        <button
                                            type="submit"
                                            className="proposal-submit-btn"
                                            disabled={submitting}
                                        >
                                            {submitting
                                                ? "Submitting..."
                                                : "Submit Proposal"}
                                        </button>

                                        <button
                                            type="button"
                                            className="proposal-cancel-btn"
                                            onClick={() => setShowForm(false)}
                                            disabled={submitting}
                                        >
                                            Cancel
                                        </button>

                                    </div>

                                </form>

                            </div>
                        )}

                    </div>
                )}

                {/* CLIENT MESSAGE */}
                {project.status === "open" &&
                    user.role === "client" && (

                    <div className="alert alert-light border mt-4">
                        <p className="mb-0 text-dark">
                            You can manage your project from My Projects.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default ProjectDetails;

