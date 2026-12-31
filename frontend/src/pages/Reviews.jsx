
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "../Style.css";


function Reviews() {
    const { userId } = useParams();

    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const [reviewsRes, ratingRes] = await Promise.all([
                    API.get(`/reviews/user/${userId}`),
                    API.get(`/reviews/rating/${userId}`)
                ]);

                setReviews(reviewsRes.data.reviews || []);
                setAverageRating(ratingRes.data.averageRating || 0);
                setTotalReviews(ratingRes.data.totalReviews || 0);

            } catch (err) {
                console.error("Error fetching reviews:", err);
                setError(
                    err.response?.data?.message ||
                    "Unable to load reviews."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, [userId]);

    if (loading) {
        return <div className="reviews-message">Loading reviews...</div>;
    }

    if (error) {
        return <div className="reviews-message">{error}</div>;
    }

    return (
        <div className="reviews-page">

            <div className="reviews-header">
                <h1>Reviews & Ratings</h1>
                <p>See what people say about working together.</p>
            </div>

            <div className="rating-summary">
                <h2>{averageRating.toFixed(1)} / 5</h2>

                <div className="rating-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <span
                            key={star}
                            className={
                                star <= Math.round(averageRating)
                                    ? "star active"
                                    : "star"
                            }
                        >
                            ★
                        </span>
                    ))}
                </div>

                <p>
                    Based on {totalReviews} review(s)
                </p>
            </div>

            <div className="reviews-list">
                <h2>All Reviews</h2>

                {reviews.length === 0 ? (
                    <p className="no-reviews">
                        No reviews available yet.
                    </p>
                ) : (
                    reviews.map((review) => (
                        <div className="review-card" key={review._id}>

                            <div className="review-user">

                                {review.reviewer?.profileImage ? (
                                    <img
                                        src={review.reviewer.profileImage}
                                        alt="Reviewer"
                                        className="review-avatar"
                                    />
                                ) : (
                                    <div className="review-avatar-placeholder">
                                        {review.reviewer?.name
                                            ?.charAt(0)
                                            .toUpperCase() || "U"}
                                    </div>
                                )}

                                <div>
                                    <h3>
                                        {review.reviewer?.name || "User"}
                                    </h3>

                                    <p>
                                        {review.project?.title || "Project"}
                                    </p>
                                </div>
                            </div>

                            <div className="review-stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <span
                                        key={star}
                                        className={
                                            star <= review.rating
                                                ? "star active"
                                                : "star"
                                        }
                                    >
                                        ★
                                    </span>
                                ))}
                            </div>

                            <p className="review-comment">
                                {review.comment}
                            </p>

                            <small>
                                {new Date(review.createdAt).toLocaleDateString()}
                            </small>

                        </div>
                    ))
                )}
            </div>

        </div>
    );
}

export default Reviews;
