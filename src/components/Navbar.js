
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Profile</NavLink>
      <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>About Me</NavLink>
      <NavLink to="/education" className={({isActive}) => isActive ? 'active' : ''}>Education</NavLink>
      <NavLink to="/skills" className={({isActive}) => isActive ? 'active' : ''}>Skills</NavLink>
      <NavLink to="/hobbies" className={({isActive}) => isActive ? 'active' : ''}>Hobbies</NavLink>
      <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact</NavLink>
    </nav>
  );
}
