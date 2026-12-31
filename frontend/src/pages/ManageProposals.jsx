
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../Style.css";

function ManageProposals() {
    const [proposals, setProposals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [deletingId, setDeletingId] = useState(null);

    const fetchProposals = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/admin/proposals", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProposals(response.data.proposals);

        } catch (error) {
            console.log("Fetch Proposals Error:", error);
            alert(error.response?.data?.message || "Failed to fetch proposals");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProposals();
    }, []);

    const handleDelete = async (proposalId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this proposal?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(proposalId);

            const token = localStorage.getItem("token");

            const response = await API.delete(
                `/admin/proposals/${proposalId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProposals(previous =>
                previous.filter(proposal => proposal._id !== proposalId)
            );

            alert(response.data.message);

        } catch (error) {
            console.log("Delete Proposal Error:", error);
            alert(error.response?.data?.message || "Failed to delete proposal");
        } finally {
            setDeletingId(null);
        }
    };

    const filteredProposals = proposals.filter(proposal => {
        const freelancerName =
            proposal.freelancer?.name?.toLowerCase() || "";

        const projectTitle =
            proposal.project?.title?.toLowerCase() || "";

        const matchesSearch =
            freelancerName.includes(search.toLowerCase()) ||
            projectTitle.includes(search.toLowerCase());

        const matchesStatus =
            filterStatus === "all" || proposal.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    if (loading) {
        return <h2>Loading Proposals...</h2>;
    }

    return (
        <div className="manage-proposals-page">

            <div className="manage-proposals-header">
                <div>
                    <h1>Manage Proposals</h1>
                    <p>Manage all freelancer proposals on WorkBridge</p>
                </div>

                <div className="proposals-total">
                    <span>Total Proposals</span>
                    <h2>{proposals.length}</h2>
                </div>
            </div>

            <div className="proposals-summary">

                <div className="proposal-summary-card">
                    <h3>{proposals.filter(p => p.status === "pending").length}</h3>
                    <p>Pending</p>
                </div>

                <div className="proposal-summary-card">
                    <h3>{proposals.filter(p => p.status === "accepted").length}</h3>
                    <p>Accepted</p>
                </div>

                <div className="proposal-summary-card">
                    <h3>{proposals.filter(p => p.status === "rejected").length}</h3>
                    <p>Rejected</p>
                </div>

            </div>

            <div className="proposals-table-container">

                <div className="proposals-table-heading">
                    <h2>All Proposals</h2>

                    <div className="proposals-filters">

                        <input
                            type="text"
                            placeholder="Search freelancer or project..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="accepted">Accepted</option>
                            <option value="rejected">Rejected</option>
                        </select>

                    </div>
                </div>

                <div className="proposals-table-scroll">

                    <table className="proposals-table">

                        <thead>
                            <tr>
                                <th>Freelancer</th>
                                <th>Project</th>
                                <th>Proposed Budget</th>
                                <th>Delivery Time</th>
                                <th>Status</th>
                                <th>Submitted Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredProposals.map(proposal => (
                                <tr key={proposal._id}>

                                    <td>
                                        <strong>
                                            {proposal.freelancer?.name || "Unknown"}
                                        </strong>
                                        <br />
                                        <small>
                                            {proposal.freelancer?.email || ""}
                                        </small>
                                    </td>

                                    <td>
                                        {proposal.project?.title || "Project Deleted"}
                                    </td>

                                    <td>₹{proposal.proposedBudget}</td>

                                    <td>{proposal.deliveryTime}</td>

                                    <td>
                                        <span className={`proposal-status ${proposal.status}`}>
                                            {proposal.status}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(proposal.createdAt).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <button
                                            className="proposal-delete-btn"
                                            onClick={() => handleDelete(proposal._id)}
                                            disabled={deletingId === proposal._id}
                                        >
                                            {deletingId === proposal._id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                    {filteredProposals.length === 0 && (
                        <p className="proposals-empty">
                            No proposals found.
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default ManageProposals;
