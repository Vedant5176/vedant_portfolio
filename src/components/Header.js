import React from 'react';
import myPhoto from '../assets/photo.jpg'; // You named it 'myPhoto'

export default function Header() {
  return (
    <header>
      {/* You must use 'myPhoto' here */}
      <img src={myPhoto} alt="Profile" className="profile-img" /> 
      <h1>Piyush darekar</h1>
      <p>Web Developer & Designer</p>
    </header>
  );
}