import React from 'react';
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket } from '@fortawesome/free-solid-svg-icons';
import '../styles/components/NavigationBar.css';

const NavigationBar = () => {
  return (
    <nav className="navigation-bar">
      <div className="navigation-bar__logo">
        <FontAwesomeIcon icon={faRocket} className="navigation-bar__logo-icon" />
        <NavLink to="/" className="navigation-bar__logo-text">
          Space Travel
        </NavLink>
      </div>
      <div className="navigation-bar__links">
        <NavLink to="/spacecrafts" className="navigation-bar__link">
          Spacecrafts
        </NavLink>
        <NavLink to="/planets" className="navigation-bar__link">
          Planets
        </NavLink>
      </div>
    </nav>
  );
};

export default NavigationBar;
