
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../Style.css";

function MyProposals() {
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [deliveryForms, setDeliveryForms] = useState({});
    const [submittingId, setSubmittingId] = useState("");
    const [deliveryMessages, setDeliveryMessages] = useState({});

    useEffect(() => {
        const fetchMyProposals = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/proposals/myproposals", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setProposals(response.data.proposals || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load your proposals."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMyProposals();
    }, []);

    const handleDeliveryChange = (proposalId, field, value) => {
        setDeliveryForms(prev => ({
            ...prev,
            [proposalId]: {
                ...prev[proposalId],
                [field]: value
            }
        }));
    };

    const handleSubmitDelivery = async (proposalId) => {
        const form = deliveryForms[proposalId];

        if (!form?.liveDemoUrl || !form?.deliveryDescription) {
            setDeliveryMessages(prev => ({
                ...prev,
                [proposalId]: {
                    type: "error",
                    text: "Please fill all delivery fields."
                }
            }));
            return;
        }

        try {
            setSubmittingId(proposalId);

            const token = localStorage.getItem("token");

            const response = await API.put(
                `/proposals/delivery/${proposalId}`,
                {
                    liveDemoUrl: form.liveDemoUrl,
                    deliveryDescription: form.deliveryDescription
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProposals(prev =>
                prev.map(proposal =>
                    proposal._id === proposalId
                        ? response.data.proposal
                        : proposal
                )
            );

            setDeliveryMessages(prev => ({
                ...prev,
                [proposalId]: {
                    type: "success",
                    text: "Project delivery submitted successfully!"
                }
            }));

        } catch (error) {
            setDeliveryMessages(prev => ({
                ...prev,
                [proposalId]: {
                    type: "error",
                    text:
                        error.response?.data?.message ||
                        "Failed to submit project delivery."
                }
            }));
        } finally {
            setSubmittingId("");
        }
    };

    if (loading) {
        return (
            <div className="mpr-loading">
                <div className="mpr-spinner"></div>
                <p>Loading your proposals...</p>
            </div>
        );
    }

    return (
        <div className="mpr-page">
            <div className="mpr-container">

                <div className="mpr-header">
                    <div>
                        <span className="mpr-eyebrow">
                            FREELANCER WORKSPACE
                        </span>
                        <h1>My Proposals</h1>
                        <p>
                            Manage your applications, track project progress
                            and submit completed work.
                        </p>
                    </div>

                    <div className="mpr-total">
                        <span>Total Proposals</span>
                        <strong>{proposals.length}</strong>
                    </div>
                </div>

                {error && (
                    <div className="mpr-alert mpr-error">
                        {error}
                    </div>
                )}

                {!error && proposals.length === 0 && (
                    <div className="mpr-empty">
                        <div className="mpr-empty-icon">📄</div>
                        <h2>No Proposals Yet</h2>
                        <p>
                            You haven't submitted any proposals yet.
                            Explore available projects and apply for your
                            next opportunity!
                        </p>
                    </div>
                )}

                <div className="mpr-list">
                    {proposals.map(proposal => {
                        const status =
                            proposal.status?.toLowerCase() || "pending";

                        const statusClass =
                            status === "accepted"
                                ? "mpr-accepted"
                                : status === "rejected"
                                ? "mpr-rejected"
                                : "mpr-pending";

                        return (
                            <article className="mpr-card" key={proposal._id}>

                                <div className="mpr-card-header">
                                    <div className="mpr-project-heading">
                                        <span className="mpr-label">
                                            PROJECT APPLICATION
                                        </span>
                                        <h2>
                                            {proposal.project?.title || "Project"}
                                        </h2>
                                    </div>

                                    <span className={`mpr-status ${statusClass}`}>
                                        <span className="mpr-status-dot"></span>
                                        {proposal.status || "Pending"}
                                    </span>
                                </div>

                                <div className="mpr-details">
                                    <div className="mpr-detail-box">
                                        <span>Project Budget</span>
                                        <strong>
                                            ₹{proposal.project?.budget ?? "N/A"}
                                        </strong>
                                    </div>

                                    <div className="mpr-detail-box mpr-highlight">
                                        <span>Your Proposal</span>
                                        <strong>
                                            ₹{proposal.proposedBudget}
                                        </strong>
                                    </div>

                                    <div className="mpr-detail-box">
                                        <span>Delivery Time</span>
                                        <strong>
                                            {proposal.deliveryTime} days
                                        </strong>
                                    </div>

                                    <div className="mpr-detail-box">
                                        <span>Project Deadline</span>
                                        <strong>
                                            {proposal.project?.deadline
                                                ? new Date(
                                                    proposal.project.deadline
                                                ).toLocaleDateString()
                                                : "N/A"}
                                        </strong>
                                    </div>
                                </div>

                                <div className="mpr-cover">
                                    <h3>Cover Letter</h3>
                                    <p>{proposal.coverLetter}</p>
                                </div>

                                {status === "accepted" && (
                                    <div className="mpr-delivery">

                                        <div className="mpr-delivery-heading">
                                            <div className="mpr-delivery-icon">
                                                📦
                                            </div>
                                            <div>
                                                <h3>Project Delivery</h3>
                                                <p>
                                                    Submit your completed work
                                                    to the client.
                                                </p>
                                            </div>
                                        </div>

                                        {proposal.deliverySubmitted ? (
                                            <div className="mpr-delivery-complete">
                                                <div className="mpr-delivery-success">
                                                    <span>✓</span>
                                                    Delivery Submitted
                                                </div>

                                                <div className="mpr-delivery-info">
                                                    <label>Live Demo</label>
                                                    <a
                                                        href={proposal.liveDemoUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        View Live Project ↗
                                                    </a>
                                                </div>

                                                <div className="mpr-delivery-info">
                                                    <label>Delivery Description</label>
                                                    <p>
                                                        {proposal.deliveryDescription}
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="mpr-delivery-form">

                                                <div className="mpr-info-message">
                                                    Your proposal has been accepted!
                                                    Submit your completed project
                                                    demo and delivery details below.
                                                </div>

                                                <div className="mpr-field">
                                                    <label>
                                                        Live Demo URL
                                                    </label>
                                                    <input
                                                        type="url"
                                                        placeholder="https://your-project-demo.com"
                                                        value={
                                                            deliveryForms[proposal._id]?.liveDemoUrl || ""
                                                        }
                                                        onChange={e =>
                                                            handleDeliveryChange(
                                                                proposal._id,
                                                                "liveDemoUrl",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="mpr-field">
                                                    <label>
                                                        Delivery Description
                                                    </label>
                                                    <textarea
                                                        rows="4"
                                                        placeholder="Describe your completed project and its features..."
                                                        value={
                                                            deliveryForms[proposal._id]?.deliveryDescription || ""
                                                        }
                                                        onChange={e =>
                                                            handleDeliveryChange(
                                                                proposal._id,
                                                                "deliveryDescription",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <button
                                                    type="button"
                                                    className="mpr-submit-btn"
                                                    onClick={() =>
                                                        handleSubmitDelivery(proposal._id)
                                                    }
                                                    disabled={
                                                        submittingId === proposal._id
                                                    }
                                                >
                                                    {submittingId === proposal._id
                                                        ? "Submitting..."
                                                        : "Submit Project Delivery →"}
                                                </button>
                                            </div>
                                        )}

                                        {deliveryMessages[proposal._id] && (
                                            <div className={`mpr-alert ${
                                                deliveryMessages[proposal._id].type === "success"
                                                    ? "mpr-success"
                                                    : "mpr-error"
                                            }`}>
                                                {deliveryMessages[proposal._id].text}
                                            </div>
                                        )}
                                    </div>
                                )}

                            </article>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default MyProposals;
