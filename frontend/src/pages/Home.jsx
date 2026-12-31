
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function Home() {
  const [showRoles, setShowRoles] = useState(false);
  const navigate = useNavigate();

  const freelancers = [
    {
      id: 1,
      name: "John Mathew",
      role: "Web Developer",
      skills: "React, Node.js, MongoDB",
      experience: "3 Years Experience",
      description: "Creating modern and responsive websites.",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 2,
      name: "Sarah Thomas",
      role: "UI/UX Designer",
      skills: "Figma, Adobe XD, Photoshop",
      experience: "2 Years Experience",
      description: "Designing creative and user-friendly interfaces.",
      image: "https://i.pravatar.cc/150?img=47",
    },
    {
      id: 3,
      name: "David Joseph",
      role: "Content Writer",
      skills: "SEO, Blogging, Copywriting",
      experience: "4 Years Experience",
      description: "Writing engaging content for businesses.",
      image: "https://i.pravatar.cc/150?img=33",
    },
    {
      id: 4,
      name: "Anna George",
      role: "Graphic Designer",
      skills: "Photoshop, Illustrator, Canva",
      experience: "2 Years Experience",
      description: "Creating attractive graphics and brand designs.",
      image: "https://i.pravatar.cc/150?img=44",
    },
  ];

  const handleRole = (role) => {
    navigate("/register", { state: { role } });
  };

  const handleViewProfile = (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      navigate(`/freelancer/${id}`);
    }
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">

          <p className="hero-small">WELCOME TO WORKBRIDGE</p>

          <h1>
            Great Work Begins With
            <span> The Right Connection.</span>
          </h1>

          <p className="hero-description">
            Connect with talented freelancers, discover exciting projects,
            and turn your ideas into reality. Your next opportunity starts here.
          </p>

          <button
            className="get-started-btn"
            onClick={() => setShowRoles(!showRoles)}
          >
            Get Started →
          </button>

          {showRoles && (
            <div className="role-selection">

              <div className="role-card">
                <h3>I'm Hiring</h3>
                <p>
                  Find skilled freelancers and hire the right talent
                  for your projects.
                </p>
                <button onClick={() => handleRole("client")}>
                  Continue as Client
                </button>
              </div>

              <div className="role-card">
                <h3>I'm a Freelancer</h3>
                <p>
                  Discover projects, showcase your skills,
                  and grow your career.
                </p>
                <button onClick={() => handleRole("freelancer")}>
                  Continue as Freelancer
                </button>
              </div>

            </div>
          )}

        </div>

        <div className="hero-image">
          <div className="hero-card">
            <h3>Work Together</h3>
            <p>Connect. Collaborate. Grow.</p>
            <span>✦</span>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="about-section" id="about">

        <p className="section-label">ABOUT US</p>

        <h2>Building Connections, Creating Opportunities</h2>

        <p>
          WorkBridge is a platform that connects clients with talented
          freelancers. We make it easier to find opportunities, share skills,
          and complete projects together.
        </p>

      </section>

      {/* Explore Categories */}
      <section className="categories-section" id="categories">

        <p className="section-label">EXPLORE OUR TALENT</p>

        <h2>Explore Freelancers by Category</h2>

        <p>
          Discover skilled professionals across different fields
          and find the right talent for your project.
        </p>

        <button
          className="explore-categories-btn"
          onClick={() => navigate("/categories")}
        >
          Explore Categories →
        </button>

      </section>

      {/* Why Choose Us */}
      <section className="why-section">

        <p className="section-label">WHY WORKBRIDGE?</p>

        <h2>Why Choose Us?</h2>

        <div className="why-grid">

          <div className="why-card">
            <span>🤝</span>
            <h3>Easy Connections</h3>
            <p>
              Connect clients and skilled freelancers in one platform.
            </p>
          </div>

          <div className="why-card">
            <span>🚀</span>
            <h3>Grow Your Career</h3>
            <p>
              Discover new projects and improve your professional skills.
            </p>
          </div>

          <div className="why-card">
            <span>⭐</span>
            <h3>Build Your Reputation</h3>
            <p>
              Showcase your work and build trust through reviews.
            </p>
          </div>

        </div>

      </section>

      {/* Find Freelancers */}
      <section className="freelancers-section" id="freelancers">

        <p className="section-label">OUR TALENT</p>

        <h2>Find Freelancers to Work With</h2>

        <p className="section-description">
          Meet talented professionals ready to bring your ideas to life.
        </p>

        <div className="freelancer-grid">

          {freelancers.map((freelancer) => (

            <div className="freelancer-card" key={freelancer.id}>

              <img
                src={freelancer.image}
                alt={freelancer.name}
              />

              <h3>{freelancer.name}</h3>

              <h4>{freelancer.role}</h4>

              <p>
                <strong>Skills:</strong> {freelancer.skills}
              </p>

              <p>
                <strong>Experience:</strong> {freelancer.experience}
              </p>

              <p>{freelancer.description}</p>

              <button
                onClick={() => handleViewProfile(freelancer.id)}
              >
                View Profile
              </button>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;
