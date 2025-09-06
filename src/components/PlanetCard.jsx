
import React from 'react';
import '../styles/components/PlanetCard.css';

const PlanetCard = ({ planet, onSelect }) => (
	<div className="planet-card" onClick={() => onSelect && onSelect(planet.id)}>
		<img src={planet.pictureUrl?.[0] || '/default-planet.png'} alt={planet.name} className="planet-card__image" />
		<div className="planet-card__info">
			<h3 className="planet-card__name">{planet.name}</h3>
			<p className="planet-card__population">Population: {planet.currentPopulation}</p>
		</div>
	</div>
);

export default PlanetCard;
