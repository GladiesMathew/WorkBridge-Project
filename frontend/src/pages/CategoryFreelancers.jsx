
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function CategoryFreelancers() {

    const { category } = useParams();
    const navigate = useNavigate();

    const [freelancers, setFreelancers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchFreelancers = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get(
                    `/users/freelancers/category?category=${encodeURIComponent(category)}`
                );

                setFreelancers(response.data.freelancers || []);

            } catch (error) {
                console.error("Error fetching freelancers:", error);

                setError(
                    error.response?.data?.error ||
                    error.response?.data?.message ||
                    "Unable to fetch freelancers"
                );

            } finally {
                setLoading(false);
            }
        };

        fetchFreelancers();

    }, [category]);


    const handleViewProfile = (id) => {

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login to view freelancer profiles.");
            navigate("/login");
            return;
        }

        navigate(`/freelancer/${id}`);
    };


    return (
        <div className="category-freelancers-page">

            <section className="category-freelancers-hero">

                <p className="section-label">EXPLORE OUR TALENT</p>

                <h1>{category}</h1>

                <p>
                    Discover skilled freelancers in {category}.
                    Find the right professional for your next project.
                </p>

            </section>


            <section className="freelancers-list-section">

                <h2>Available Freelancers</h2>

                {loading ? (

                    <p>Loading freelancers...</p>

                ) : error ? (

                    <p>{error}</p>

                ) : freelancers.length === 0 ? (

                    <p>
                        No freelancers found in this category yet.
                    </p>

                ) : (

                    <div className="category-freelancers-grid">

                        {freelancers.map((freelancer) => (

                            <div
                                className="category-freelancer-card"
                                key={freelancer._id}
                            >

                                <img
                                    src={
                                        freelancer.profileImage ||
                                        "https://via.placeholder.com/120"
                                    }
                                    alt={freelancer.name}
                                />

                                <h3>{freelancer.name}</h3>

                                <p>{freelancer.bio || "Freelancer on WorkBridge"}</p>

                                <div className="freelancer-skills">

                                    {freelancer.skills?.map((skill, index) => (
                                        <span key={index}>
                                            {skill}
                                        </span>
                                    ))}

                                </div>

                                <button
                                    onClick={() =>
                                        handleViewProfile(freelancer._id)
                                    }
                                >
                                    View Profile →
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </div>
    );
}

export default CategoryFreelancers;
