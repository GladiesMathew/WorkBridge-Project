
import React from "react";
import "../Style.css";

function Contact() {

    const handleSubmit = (e) => {
        e.preventDefault();

        alert(
            "Thank you for contacting WorkBridge! Your message has been received."
        );

        e.target.reset();
    };

    return (
        <div className="contact-page">

            {/* CONTACT HERO */}
            <section className="contact-hero">

                <p className="section-label">GET IN TOUCH</p>

                <h1>
                    Contact <span>WorkBridge</span>
                </h1>

                <p>
                    Have a question or need assistance?
                    We are here to help you connect, collaborate
                    and grow with WorkBridge.
                </p>

            </section>


            {/* CONTACT CONTENT */}
            <section className="contact-container">

                {/* CONTACT INFORMATION */}
                <div className="contact-info">

                    <h2>Let's Talk!</h2>

                    <p>
                        Whether you are a client looking for skilled
                        freelancers or a freelancer searching for
                        opportunities, feel free to contact us.
                    </p>


                    <div className="contact-item">

                        <span>📧</span>

                        <div>
                            <h3>Email Support</h3>
                            <p>support@workbridge.com</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <span>📞</span>

                        <div>
                            <h3>Phone Support</h3>
                            <p>+91 XXXXX XXXXX</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <span>📍</span>

                        <div>
                            <h3>Location</h3>
                            <p>Kerala, India</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <span>🕒</span>

                        <div>
                            <h3>Working Hours</h3>
                            <p>Monday – Saturday</p>
                            <p>9:00 AM – 6:00 PM</p>
                        </div>

                    </div>

                </div>


                {/* CONTACT FORM */}
                <div className="contact-form-section">

                    <h2>Send Us a Message</h2>

                    <p>
                        We would love to hear from you.
                        Send us your questions or suggestions.
                    </p>


                    <form onSubmit={handleSubmit}>

                        <label>Your Name</label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            required
                        />


                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                        />


                        <label>Subject</label>

                        <input
                            type="text"
                            placeholder="Enter subject"
                            required
                        />


                        <label>Your Message</label>

                        <textarea
                            rows="5"
                            placeholder="Write your message..."
                            required
                        />


                        <button type="submit">
                            Send Message →
                        </button>

                    </form>


                    <p className="contact-note">
                        Thank you for choosing WorkBridge!
                    </p>

                </div>

            </section>

        </div>
    );
}

export default Contact;
