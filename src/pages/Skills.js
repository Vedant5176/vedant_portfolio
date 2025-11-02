import React from 'react';

export default function Skills() {
  return (
    <section className="container">
      <h2>Skills</h2>
      <ul className="skills-list">
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Git & GitHub</li>
        <li>Responsive Design</li>
        <li>Figma</li>
      </ul>

      <h3>Certificates</h3>
      <div className="certificates">
        {/* Example certificate placeholders */}
        <a href="/certificates/Coursera Blockchain main Piyush.pdf" target="_blank" rel="noopener noreferrer" className="certificate-card">
          Coursera Certificate
        </a>
        <br>
        </br>
        <a href="/certificates/Piyush Red Hat (sem 5).pdf" target="_blank" rel="noopener noreferrer" className="certificate-card">
          RedHat Academy Certificate
        </a>
        <br>
        </br>
        <a href="/certificates/Piyush Darekar_piyushdarekar7003@gmail.com.pdf" target="_blank" rel="noopener noreferrer" className="certificate-card">
          StaxTech Internship Certificate
        </a>
        {/* Add more as needed */}
      </div>
    </section>
  );
}
