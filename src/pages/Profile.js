// src/pages/Profile.js

import React from "react";
import myPhoto from "../assets/photo.jpg";
import "./profile.css"; // 1. IMPORT the new CSS file

export default function Profile() {
  return (
    <section className="profile container">
      <div className="profile-content">
        <div className="photo-wrapper">
          <img src={myPhoto} alt="Piyush Darekar" className="profile-photo" />
        </div>

        <div className="profile-text">
          <h2>
            Hi, I'm <span className="highlight">Piyush Darekar</span> 👋
          </h2>
          <p>
            I’m a passionate web developer who loves creating interactive and
            responsive web experiences using React, JavaScript, and modern
            front-end tools.
          </p>
        </div>
      </div>

      {/* 2. The <style jsx> tag has been REMOVED */}
    </section>
  );
}