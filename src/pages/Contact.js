import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-z\s]+$/;

    if (!nameRegex.test(formData.name)) {
      setError("Name should contain only letters and spaces.");
      return false;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address (must include @).");
      return false;
    }

    if (!formData.message.trim()) {
      setError("Message cannot be empty.");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted:", formData);
      setSuccess("Your message has been sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="container">
      <h2>Contact</h2>

      {/* Contact Info Section */}
      <div className="contact-info">
        <p><strong>Email:</strong> piyushdarekar7003@gmail.com</p>
        <p><strong>Phone:</strong> ‪+91 7888167003‬</p>
        <p>
          <strong>LinkedIn:</strong>{" "}
          <a
            href="https://in.linkedin.com/in/piyush-darekar-89016a28a?trk=people-guest_people_search-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit my LinkedIn Profile
          </a>
        </p>
      </div>

      {/* Contact Form Section */}
      <div className="chat-box">
        <h3>Send me a message</h3>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send</button>
        </form>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
      </div>

      {/* Inline Styling (optional) */}
      <style jsx>{`
        .chat-box {
          margin-top: 2rem;
          padding: 1.5rem;
          border: 1px solid #ddd;
          border-radius: 10px;
          background-color: #fafafa;
          max-width: 500px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        input, textarea {
          padding: 0.7rem;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 1rem;
        }

        textarea {
          min-height: 100px;
          resize: vertical;
        }

        button {
          background-color: #007bff;
          color: white;
          border: none;
          padding: 0.7rem;
          border-radius: 6px;
          cursor: pointer;
        }

        button:hover {
          background-color: #0056b3;
        }

        .error {
          color: red;
          margin-top: 0.5rem;
        }

        .success {
          color: green;
          margin-top: 0.5rem;
        }
      `}</style>
    </section>
  );
}
