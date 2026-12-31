
import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function Dashboard() {
    const navigate = useNavigate();

    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("user") || "null");
    } catch {
        localStorage.removeItem("user");
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (!user) {
        return null;
    }

    const dashboardItems = {
        client: [
            {
                icon: "📝",
                title: "Post a Project",
                description: "Create a new project and find talented freelancers.",
                button: "Post Project",
                path: "/post-project",
                color: "primary"
            },
            {
                icon: "📂",
                title: "My Projects",
                description: "View, edit and manage all your posted projects.",
                button: "View Projects",
                path: "/my-projects",
                color: "success"
            },
            {
                icon: "📩",
                title: "View Proposals",
                description: "Check proposals submitted by freelancers.",
                button: "View Proposals",
                path: "/my-projects",
                color: "info"
            }
        ],

        freelancer: [
            {
                icon: "🔍",
                title: "Find Projects",
                description: "Explore available projects and find new opportunities.",
                button: "Explore Projects",
                path: "/projects",
                color: "primary"
            },
            {
                icon: "📄",
                title: "My Proposals",
                description: "Track your submitted proposals and their status.",
                button: "View Proposals",
                path: "/my-proposals",
                color: "success"
            },
            {
                icon: "👤",
                title: "My Profile",
                description: "Manage your professional profile, skills and ratings.",
                button: "View Profile",
                path: "/my-profile",
                color: "info"
            }
        ],

        admin: [
            {
                icon: "👥",
                title: "Manage Users",
                description: "View and manage registered platform users.",
                button: "Manage Users",
                path: "/admin/users",
                color: "primary"
            },
            {
                icon: "📁",
                title: "Manage Projects",
                description: "Monitor and manage projects on WorkBridge.",
                button: "Manage Projects",
                path: "/admin/projects",
                color: "success"
            },
            {
                icon: "⭐",
                title: "Manage Reviews",
                description: "Monitor reviews and feedback from users.",
                button: "Manage Reviews",
                path: "/admin/reviews",
                color: "info"
            }
        ]
    };

    const currentItems = dashboardItems[user.role] || [];

    return (
        <div className="workbridge-dashboard py-5">

            <div className="container">

                {/* Welcome Section */}
                <div className="dashboard-welcome p-4 p-md-5 rounded-4 mb-5 shadow">

                    <div className="row align-items-center">

                        <div className="col-md-8">

                            <span className="badge bg-light text-primary mb-3">
                                WORKBRIDGE DASHBOARD
                            </span>

                            <h1 className="fw-bold mb-3">
                                Welcome, {user.name}! 👋
                            </h1>

                            <p className="mb-3">
                                Welcome to WorkBridge. Manage your activities
                                and explore opportunities from your dashboard.
                            </p>

                            <span className="badge bg-success text-white px-3 py-2">
                                {user.role?.toUpperCase()} ACCOUNT
                            </span>

                        </div>

                        <div className="col-md-4 text-center mt-4 mt-md-0">
                            <div className="dashboard-welcome-icon">
                                🚀
                            </div>
                        </div>

                    </div>

                </div>

                {/* Dashboard Heading */}
                <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

                    <div>
                        <h2 className="fw-bold mb-2">
                            {user.role === "client"
                                ? "Client Dashboard"
                                : user.role === "freelancer"
                                ? "Freelancer Dashboard"
                                : "Admin Dashboard"}
                        </h2>

                        <p className="text-secondary mb-0">
                            Choose an option to get started.
                        </p>
                    </div>

                </div>

                {/* Dashboard Cards */}
                <div className="row g-4">

                    {currentItems.map((item, index) => (

                        <div className="col-12 col-md-6 col-lg-4" key={index}>

                            <div className="card dashboard-action-card h-100 shadow-sm border-0">

                                <div className="card-body p-4 d-flex flex-column">

                                    <div className={`dashboard-action-icon ${item.color}`}>
                                        {item.icon}
                                    </div>

                                    <h4 className="fw-bold mt-3 mb-2">
                                        {item.title}
                                    </h4>

                                    <p className="text-secondary flex-grow-1">
                                        {item.description}
                                    </p>

                                    <button
                                        className={`btn btn-${item.color} w-100 mt-3`}
                                        onClick={() => navigate(item.path)}
                                    >
                                        {item.button} →
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Logout Section */}
                <div className="text-center mt-5">

                    <button
                        className="btn btn-outline-danger px-4 py-2"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
