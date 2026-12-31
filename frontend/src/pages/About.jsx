import React from "react";
import { Link } from "react-router-dom";
import "../Style.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-tag">GET TO KNOW US</p>

          <h1>
            Bringing Talent and
            <span> Opportunity Together</span>
          </h1>

          <p>
            Every great achievement starts with a connection.
            WorkBridge helps talented freelancers and clients
            come together to turn ideas into reality.
          </p>

          <Link to="/register" className="about-hero-btn">
            Be Part of WorkBridge →
          </Link>
        </div>
      </section>

      {/* Who We Are */}
      <section className="who-section">
        <div className="who-image">
          <div className="who-image-box">
            <span>🤝</span>
            <h3>Connecting People</h3>
            <p>Creating Opportunities</p>
          </div>
        </div>

        <div className="who-content">
          <p className="about-label">WHO WE ARE</p>

          <h2>More Than Just a Freelancing Platform</h2>

          <p>
            WorkBridge is a platform that connects clients
            with skilled freelancers from different professional
            fields. We believe that the right connection can
            create amazing results.
          </p>

          <p>
            Our platform gives clients an opportunity to find
            talented professionals and helps freelancers discover
            projects where they can showcase their abilities.
          </p>

          <p>
            We bring both sides together in one place to make
            professional collaboration easier and more accessible.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-vision">
        <div className="about-heading">
          <p className="about-label">OUR PURPOSE</p>
          <h2>Our Mission & Vision</h2>
          <p>What inspires us to build WorkBridge every day.</p>
        </div>

        <div className="mv-grid">
          <div className="mv-card">
            <div className="mv-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To create a platform where clients can find the
              right talent and freelancers can discover valuable
              opportunities to grow professionally.
            </p>
          </div>

          <div className="mv-card">
            <div className="mv-icon">🌍</div>
            <h3>Our Vision</h3>
            <p>
              To build a trusted community that makes collaboration
              easier and creates opportunities for talented people
              to achieve their goals.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <div className="about-heading">
          <p className="about-label">WHY WORKBRIDGE?</p>
          <h2>Why Choose Us?</h2>
          <p>
            We make professional connections simple,
            meaningful and valuable.
          </p>
        </div>

        <div className="about-why-grid">

          <div className="about-why-card">
            <span>🔗</span>
            <h3>Easy Connections</h3>
            <p>
              Connect clients and freelancers through one
              convenient platform.
            </p>
          </div>

          <div className="about-why-card">
            <span>💼</span>
            <h3>Find Opportunities</h3>
            <p>
              Discover projects and connect with people
              who match your professional skills.
            </p>
          </div>

          <div className="about-why-card">
            <span>⭐</span>
            <h3>Build Your Reputation</h3>
            <p>
              Showcase your skills, complete projects
              and build professional credibility.
            </p>
          </div>

          <div className="about-why-card">
            <span>🚀</span>
            <h3>Professional Growth</h3>
            <p>
              Explore new experiences and improve your
              professional journey.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="about-heading">
          <p className="about-label">WHAT WE BELIEVE IN</p>
          <h2>Our Core Values</h2>
        </div>

        <div className="values-grid">
          <div className="value-item">
            <span>🤝</span>
            <h3>Trust</h3>
            <p>Building honest and reliable connections.</p>
          </div>

          <div className="value-item">
            <span>💡</span>
            <h3>Creativity</h3>
            <p>Encouraging new ideas and innovative thinking.</p>
          </div>

          <div className="value-item">
            <span>🌱</span>
            <h3>Growth</h3>
            <p>Supporting continuous learning and improvement.</p>
          </div>
        </div>
      </section>

      {/* Thoughts */}
      <section className="thoughts-section">
        <p className="about-label">A LITTLE INSPIRATION</p>
        <h2>Some Thoughts We Believe In</h2>

        <div className="thoughts-grid">
          <div className="thought-card">
            <span>“</span>
            <h3>
              Great things in business are never done by one person.
              They're done by a team of people.
            </h3>
            <p>— The Power of Collaboration</p>
          </div>

          <div className="thought-card">
            <span>“</span>
            <h3>
              Your skills create opportunities.
              Your hard work turns them into success.
            </h3>
            <p>— The Spirit of WorkBridge</p>
          </div>

          <div className="thought-card">
            <span>“</span>
            <h3>
              The right connection today can create
              a better tomorrow.
            </h3>
            <p>— Our Belief</p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Your Next Opportunity Starts Here!</h2>
        <p>
          Whether you are looking for talent or searching
          for projects, WorkBridge is ready to connect you.
        </p>

        <Link to="/register" className="about-cta-btn">
          Join WorkBridge →
        </Link>
      </section>

  
    </div>
  );
}

export default About;
