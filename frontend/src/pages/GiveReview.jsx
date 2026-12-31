
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function GiveReview() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [freelancer, setFreelancer] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchAcceptedFreelancer = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get(
          `/proposals/project/${projectId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const proposals =
          response.data.proposals || response.data;

        const acceptedProposal = proposals.find(
          (proposal) => proposal.status === "accepted"
        );

        if (!acceptedProposal || !acceptedProposal.freelancer) {
          alert("Accepted freelancer not found.");
          navigate("/my-projects");
          return;
        }

        setFreelancer(acceptedProposal.freelancer);
      } catch (error) {
        console.log(error.response?.data || error.message);
        alert(
          error.response?.data?.message ||
          "Failed to load freelancer details."
        );
        navigate("/my-projects");
      } finally {
        setLoading(false);
      }
    };

    fetchAcceptedFreelancer();
  }, [projectId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please select a star rating.");
      return;
    }

    if (!comment.trim()) {
      alert("Please enter your review.");
      return;
    }

    try {
      setSubmitting(true);

      const token = localStorage.getItem("token");

      const response = await API.post(
        "/reviews",
        {
          project: projectId,
          reviewedUser: freelancer._id,
          rating,
          comment: comment.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message || "Review submitted successfully!");
      navigate("/my-projects");

    } catch (error) {
      console.log(error.response?.data || error.message);

      alert(
        error.response?.data?.message ||
        "Failed to submit review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="gr-status">
        <div className="gr-spinner"></div>
        <p>Loading review form...</p>
      </div>
    );
  }

  if (!freelancer) {
    return (
      <div className="gr-status">
        <h2>Freelancer not found.</h2>
      </div>
    );
  }

  return (
    <div className="gr-page">
      <div className="gr-container">

        <div className="gr-heading">
          <span className="gr-eyebrow">YOUR FEEDBACK MATTERS</span>
          <h1>Share Your Experience</h1>
          <p>
            Your feedback helps other clients make better decisions
            and recognises great work.
          </p>
        </div>

        <div className="gr-card">

          <div className="gr-freelancer">
            <div className="gr-avatar">
              {freelancer.profileImage ? (
                <img
                  src={freelancer.profileImage}
                  alt={freelancer.name}
                />
              ) : (
                <span>
                  {freelancer.name?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div>
              <span className="gr-small-label">REVIEWING</span>
              <h2>{freelancer.name}</h2>
              <p>Freelancer</p>
            </div>
          </div>

          <div className="gr-divider"></div>

          <form onSubmit={handleSubmit}>

            <div className="gr-form-section">
              <label className="gr-label">
                Rate your experience
              </label>

              <p className="gr-hint">
                How satisfied are you with the freelancer's work?
              </p>

              <div className="gr-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`gr-star ${
                      star <= rating ? "active" : ""
                    }`}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5 stars`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <p className="gr-rating-text">
                {rating === 0
                  ? "Select a rating"
                  : `${rating} out of 5 stars selected`}
              </p>
            </div>

            <div className="gr-form-section">
              <label className="gr-label" htmlFor="review-comment">
                Write your review
              </label>

              <p className="gr-hint">
                Share what went well and how your experience was.
              </p>

              <textarea
                id="review-comment"
                className="gr-textarea"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your feedback here..."
                rows="6"
                required
              />

              <div className="gr-char-count">
                {comment.length} characters
              </div>
            </div>

            <div className="gr-actions">
              <button
                type="button"
                className="gr-cancel-btn"
                onClick={() => navigate("/my-projects")}
                disabled={submitting}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="gr-submit-btn"
                disabled={submitting}
              >
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </div>

          </form>
        </div>

        <p className="gr-footer-note">
          <span>★</span> Honest feedback builds a stronger WorkBridge community.
        </p>

      </div>
    </div>
  );
}

export default GiveReview;
