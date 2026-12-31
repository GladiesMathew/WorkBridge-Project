import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function FreelancerProfile() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [freelancer, setFreelancer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get(`/users/${id}`);
                setFreelancer(response.data.user || response.data);
            } catch (error) {
                console.error("Profile fetching error:", error);
                setError(
                    error.response?.data?.message ||
                    "Unable to load freelancer profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [id]);

    if (loading) {
        return <div className="freelancer-profile-page">
            <h2>Loading profile...</h2>
        </div>;
    }

    if (error || !freelancer) {
        return <div className="freelancer-profile-page">
            <h2>{error || "Freelancer not found."}</h2>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>;
    }

    return (
        <div className="freelancer-profile-page">

            <div className="freelancer-profile-card">

                <img
                    src={
                        freelancer.profileImage ||
                        "https://via.placeholder.com/150"
                    }
                    alt={freelancer.name}
                    className="freelancer-profile-image"
                />

                <h1>{freelancer.name}</h1>

                <p className="freelancer-profile-role">
                    {freelancer.role}
                </p>

                <div className="freelancer-profile-section">
                    <h2>About Freelancer</h2>
                    <p>
                        {freelancer.bio ||
                            "No description added yet."}
                    </p>
                </div>

                <div className="freelancer-profile-section">
                    <h2>Skills</h2>

                    {freelancer.skills?.length > 0 ? (
                        <div className="freelancer-profile-skills">
                            {freelancer.skills.map((skill, index) => (
                                <span key={index}>{skill}</span>
                            ))}
                        </div>
                    ) : (
                        <p>No skills added yet.</p>
                    )}
                </div>

                <div className="freelancer-profile-section">
                    <h2>Member Since</h2>
                    <p>
                        {freelancer.createdAt
                            ? new Date(
                                freelancer.createdAt
                            ).toLocaleDateString()
                            : "Not available"}
                    </p>
                </div>

                <button
                    className="profile-back-button"
                    onClick={() => navigate(-1)}
                >
                    Go Back
                </button>

            </div>
        </div>
    );
}

export default FreelancerProfile;
