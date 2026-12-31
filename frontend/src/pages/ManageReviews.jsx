
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../Style.css";

function ManageReviews() {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const fetchReviews = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/admin/reviews", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setReviews(response.data.reviews || []);
        } catch (error) {
            console.log("Fetch Reviews Error:", error);
            alert(error.response?.data?.message || "Failed to fetch reviews");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const handleDelete = async (reviewId) => {
        if (!window.confirm("Are you sure you want to delete this review?")) {
            return;
        }

        try {
            setDeletingId(reviewId);

            const token = localStorage.getItem("token");

            const response = await API.delete(
                `/admin/reviews/${reviewId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReviews(previous =>
                previous.filter(review => review._id !== reviewId)
            );

            alert(response.data.message);
        } catch (error) {
            console.log("Delete Review Error:", error);
            alert(error.response?.data?.message || "Failed to delete review");
        } finally {
            setDeletingId(null);
        }
    };

    const filteredReviews = reviews.filter(review => {
        const reviewer = review.reviewer?.name?.toLowerCase() || "";
        const reviewedUser = review.reviewedUser?.name?.toLowerCase() || "";
        const project = review.project?.title?.toLowerCase() || "";
        const comment = review.comment?.toLowerCase() || "";

        const searchText = search.toLowerCase();

        return (
            reviewer.includes(searchText) ||
            reviewedUser.includes(searchText) ||
            project.includes(searchText) ||
            comment.includes(searchText)
        );
    });

    if (loading) {
        return <h2>Loading Reviews...</h2>;
    }

    return (
        <div className="manage-reviews-page">
            <div className="manage-reviews-header">
                <div>
                    <h1>Manage Reviews</h1>
                    <p>Manage all reviews on WorkBridge</p>
                </div>

                <div className="reviews-total">
                    <span>Total Reviews</span>
                    <h2>{reviews.length}</h2>
                </div>
            </div>

            <div className="reviews-table-container">
                <div className="reviews-table-heading">
                    <h2>All Reviews</h2>

                    <input
                        type="text"
                        placeholder="Search reviews..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>

                <div className="reviews-table-scroll">
                    <table className="reviews-table">
                        <thead>
                            <tr>
                                <th>Reviewer</th>
                                <th>Reviewed User</th>
                                <th>Project</th>
                                <th>Rating</th>
                                <th>Comment</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredReviews.map(review => (
                                <tr key={review._id}>
                                    <td>{review.reviewer?.name || "Unknown"}</td>
                                    <td>{review.reviewedUser?.name || "Unknown"}</td>
                                    <td>{review.project?.title || "Project Deleted"}</td>
                                    <td>{review.rating} / 5</td>
                                    <td>{review.comment}</td>
                                    <td>
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </td>
                                    <td>
                                        <button
                                            className="review-delete-btn"
                                            onClick={() => handleDelete(review._id)}
                                            disabled={deletingId === review._id}
                                        >
                                            {deletingId === review._id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredReviews.length === 0 && (
                        <p className="reviews-empty">No reviews found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ManageReviews;
