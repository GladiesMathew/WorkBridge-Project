
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalClients: 0,
        totalFreelancers: 0,
        totalProjects: 0,
        totalProposals: 0,
        totalReviews: 0,

        projectStats: {
            openProjects: 0,
            inProgressProjects: 0,
            completedProjects: 0,
            cancelledProjects: 0
        },

        proposalStats: {
            pendingProposals: 0,
            acceptedProposals: 0,
            rejectedProposals: 0
        }
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/admin/stats", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setStats(prev => ({
                    ...prev,
                    ...response.data,
                    projectStats: {
                        ...prev.projectStats,
                        ...response.data.projectStats
                    },
                    proposalStats: {
                        ...prev.proposalStats,
                        ...response.data.proposalStats
                    }
                }));

            } catch (error) {
                console.log("Error fetching admin statistics:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const mainStats = [
        { title: "Total Users", value: stats.totalUsers },
        { title: "Total Clients", value: stats.totalClients },
        { title: "Total Freelancers", value: stats.totalFreelancers },
        { title: "Total Projects", value: stats.totalProjects },
        { title: "Total Proposals", value: stats.totalProposals },
        { title: "Total Reviews", value: stats.totalReviews }
    ];

    const projectStats = [
        { title: "Open Projects", value: stats.projectStats.openProjects },
        { title: "In Progress", value: stats.projectStats.inProgressProjects },
        { title: "Completed", value: stats.projectStats.completedProjects },
        { title: "Cancelled", value: stats.projectStats.cancelledProjects }
    ];

    const proposalStats = [
        { title: "Pending Proposals", value: stats.proposalStats.pendingProposals },
        { title: "Accepted Proposals", value: stats.proposalStats.acceptedProposals },
        { title: "Rejected Proposals", value: stats.proposalStats.rejectedProposals }
    ];

    return (
        <div className="admin-dashboard">

            <h1>Admin Dashboard</h1>
            <p>Welcome to WorkBridge Admin Panel</p>

            {loading ? (
                <p>Loading statistics...</p>
            ) : (
                <>
                    <h2>Overall Statistics</h2>

                    <div className="admin-stats">
                        {mainStats.map((item) => (
                            <div className="admin-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <h2>{item.value}</h2>
                            </div>
                        ))}
                    </div>

                    <h2>Project Statistics</h2>

                    <div className="admin-stats">
                        {projectStats.map((item) => (
                            <div className="admin-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <h2>{item.value}</h2>
                            </div>
                        ))}
                    </div>

                    <h2>Proposal Statistics</h2>

                    <div className="admin-stats">
                        {proposalStats.map((item) => (
                            <div className="admin-card" key={item.title}>
                                <h3>{item.title}</h3>
                                <h2>{item.value}</h2>
                            </div>
                        ))}
                    </div>
                </>
            )}

            <div className="admin-actions">

                <button onClick={() => navigate("/admin/users")}>
                    Manage Users
                </button>

                <button onClick={() => navigate("/admin/projects")}>
                    Manage Projects
                </button>

                <button onClick={() => navigate("/admin/reviews")}>
                    Manage Reviews
                </button>

                <button onClick={() => navigate("/admin/proposals")}>
                    Manage Proposals
                </button>

            </div>

        </div>
    );
}

export default AdminDashboard;
