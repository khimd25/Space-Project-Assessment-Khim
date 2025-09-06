// ...existing code from components/SpacecraftCard.js...
import React from 'react';
import '../styles/components/SpacecraftCard.css';

const SpacecraftCard = ({ spacecraft, onView, onDestroy }) => (
	<div className="spacecraft-card">
		<img src={spacecraft.pictureUrl?.[0] || '/default-spacecraft.png'} alt={spacecraft.name} className="spacecraft-card__image" />
		<div className="spacecraft-card__info">
			<h3 className="spacecraft-card__name">{spacecraft.name}</h3>
			<p className="spacecraft-card__desc">{spacecraft.description}</p>
			<p className="spacecraft-card__capacity">Capacity: {spacecraft.capacity}</p>
			<button onClick={() => onView(spacecraft.id)} className="spacecraft-card__view">View</button>
			<button onClick={() => onDestroy(spacecraft.id)} className="spacecraft-card__destroy">Destroy</button>
		</div>
	</div>
);

export default SpacecraftCard;
