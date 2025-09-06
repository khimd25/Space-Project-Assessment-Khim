import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

const HomePage = () => (
	<div className="homepage">
		<h1>Welcome to Khim's Space Travel</h1>
		<p>
			After Donald Trump's destructive policies ravaged the Earth, humanity has no choice but to seek refuge on other planets. Thankfully, Khim has been preparing her spacecraft for years. Help Khim build and manage spacecraft, explore habitable planets, and evacuate as many people as possible to ensure the survival of humankind!
		</p>
		<nav className="homepage__nav">
			<Link to="/spacecrafts" className="homepage__link">View Spacecrafts</Link>
			<Link to="/planets" className="homepage__link">View Planets</Link>
			<Link to="/spacecrafts/new" className="homepage__link">Build New Spacecraft</Link>
		</nav>
		<footer className="homepage__footer">
			<small>Space Travel Project &copy; 2025</small>
		</footer>
	</div>
);

export default HomePage;
