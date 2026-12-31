
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

function ViewProposals() {
  const { projectId } = useParams();

  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProposals = async () => {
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

      setProposals(response.data.proposals || []);

    } catch (error) {
      console.log(error.response?.data || error.message);
      setError(
        error.response?.data?.message || "Failed to load proposals."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProposals();
  }, [projectId]);

  const handleAccept = async (proposalId) => {
    if (!window.confirm("Accept this proposal?")) return;

    try {
      const token = localStorage.getItem("token");

      const response = await API.put(
        `/proposals/accept/${proposalId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);
      fetchProposals();

    } catch (error) {
      alert(error.response?.data?.message || "Failed to accept proposal.");
    }
  };

  const handleReject = async (proposalId) => {
    if (!window.confirm("Reject this proposal?")) return;

    try {
      const token = localStorage.getItem("token");

      const response = await API.put(
        `/proposals/reject/${proposalId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);
      fetchProposals();

    } catch (error) {
      alert(error.response?.data?.message || "Failed to reject proposal.");
    }
  };

  if (loading) return <h2>Loading proposals...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="my-projects-page">

      <h1>Project Proposals</h1>
      <p>View proposals submitted by freelancers.</p>

      {proposals.length === 0 ? (
        <h3>No proposals received yet.</h3>
      ) : (

        <div className="my-projects-grid">

          {proposals.map((proposal) => (

            <div className="my-project-card" key={proposal._id}>

              <h2>{proposal.freelancer?.name}</h2>

              <p>
                <strong>Email:</strong>{" "}
                {proposal.freelancer?.email}
              </p>

              <p>
                <strong>Cover Letter:</strong>{" "}
                {proposal.coverLetter}
              </p>

              <p>
                <strong>Proposed Budget:</strong>{" "}
                ₹{proposal.proposedBudget}
              </p>

              <p>
                <strong>Delivery Time:</strong>{" "}
                {proposal.deliveryTime} days
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {proposal.status}
              </p>

              {/* ACCEPT / REJECT BUTTONS */}

              {proposal.status === "pending" && (
                <>
                  <button onClick={() => handleAccept(proposal._id)}>
                    Accept
                  </button>

                  <button onClick={() => handleReject(proposal._id)}>
                    Reject
                  </button>
                </>
              )}

              {/* PROJECT DELIVERY DETAILS */}

              {proposal.status === "accepted" && (

                <div className="delivery-section">

                  <h3>Project Delivery</h3>

                  {proposal.deliverySubmitted ? (

                    <div className="delivery-submitted">

                      <p>
                        <strong>Delivery Status:</strong>{" "}
                        Delivery Submitted
                      </p>

                      <p>
                        <strong>Live Demo URL:</strong>
                      </p>

                      <a
                        href={proposal.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Live Project
                      </a>

                      <p>
                        <strong>Delivery Description:</strong>
                      </p>

                      <p>{proposal.deliveryDescription}</p>

                    </div>

                  ) : (

                    <p>
                      Freelancer has not submitted the project delivery yet.
                    </p>

                  )}

                </div>

              )}

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default ViewProposals;
