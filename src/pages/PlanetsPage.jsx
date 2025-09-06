import React, { useEffect, useState, useContext, useCallback } from 'react';
// import PlanetCard from '../components/PlanetCard';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { SpaceTravelContext } from '../context/SpaceTravelContext';
import '../styles/components/PlanetCard.css';

const PlanetsPage = () => {
	const { getPlanets, getSpacecrafts, sendSpacecraftToPlanet } = useContext(SpaceTravelContext);
	const [planets, setPlanets] = useState([]);
	const [spacecrafts, setSpacecrafts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [selectedSpacecraft, setSelectedSpacecraft] = useState(null);
	const [targetPlanet, setTargetPlanet] = useState(null);

       // Helper to get spacecrafts on a planet
       const getSpacecraftsOnPlanet = (planetId) => {
	       return spacecrafts.filter(sc => sc.currentLocation === planetId);
       };

       // Helper to get population for a planet
       const getPlanetPopulation = (planetId) => {
	       return getSpacecraftsOnPlanet(planetId).reduce((sum, sc) => sum + (sc.capacity || 0), 0);
       };

       
       const fetchData = useCallback(async () => {
	       setLoading(true);
	       setError(null);
	       try {
		       const planetRes = await getPlanets();
		       const spacecraftRes = await getSpacecrafts();
		       console.log('Planets API:', planetRes);
		       console.log('Spacecrafts API:', spacecraftRes);
		       if (!planetRes || !spacecraftRes || planetRes.isError || spacecraftRes.isError || !Array.isArray(planetRes.data) || !Array.isArray(spacecraftRes.data)) {
			       throw new Error('Failed to load data');
		       }
		       setPlanets(planetRes.data);
		       setSpacecrafts(spacecraftRes.data);
	       } catch (e) {
		       setError(e.message);
	       } finally {
		       setLoading(false);
	       }
       }, [getPlanets, getSpacecrafts]);

       useEffect(() => {
	       fetchData();
	     
       }, []);

       const handleDispatch = async () => {
	       if (!selectedSpacecraft || !targetPlanet) return;
	       setError(null);
	       try {
		       // Ensure correct types: spacecraftId is string, targetPlanetId is number
		       const response = await sendSpacecraftToPlanet(selectedSpacecraft, Number(targetPlanet));
		       if (response?.isError) {
			       // Show backend error message if available
			       setError(response.data?.message || response.data || 'Failed to dispatch spacecraft.');
			       return;
		       }
		       setSelectedSpacecraft(null);
		       setTargetPlanet(null);
		       // Refresh both planets and spacecrafts
		       const [planetRes, spacecraftRes] = await Promise.all([
			       getPlanets(),
			       getSpacecrafts()
		       ]);
		       setPlanets(planetRes?.data || []);
		       setSpacecrafts(spacecraftRes?.data || []);
	       } catch (e) {
		       setError(e?.message || 'Failed to dispatch spacecraft.');
	       }
       };

       if (loading) return <Loading />;
       if (error) return <Error message={error} />;

       return (
	       <div className="planets-page">
		       <div className="dispatch-spacecraft">
			       <h3>Dispatch Spacecraft</h3>
			       <select value={selectedSpacecraft || ''} onChange={e => setSelectedSpacecraft(e.target.value)}>
				       <option value="">Select Spacecraft</option>
				       {spacecrafts.map(sc => (
					       <option key={sc.id} value={sc.id}>{sc.name}</option>
				       ))}
			       </select>
			       <select value={targetPlanet || ''} onChange={e => setTargetPlanet(Number(e.target.value))}>
				       <option value="">Select Target Planet</option>
				       {planets.map(planet => (
					       <option key={planet.id} value={planet.id}>{planet.name}</option>
				       ))}
			       </select>
			       <button onClick={handleDispatch} disabled={!selectedSpacecraft || !targetPlanet}>Send Spacecraft</button>
		       </div>
		       <h2>Planets</h2>
		       <div className="planets-list">
			       {planets.map(planet => {
				       const scOnPlanet = getSpacecraftsOnPlanet(planet.id);
				       const population = getPlanetPopulation(planet.id);
				       return (
					       <div key={planet.id} className="planet-card">
					       <img src={planet.pictureUrl || '/default-planet.png'} alt={planet.name} className="planet-card__image" />
						       <div className="planet-card__info">
							       <h3 className="planet-card__name">{planet.name}</h3>
							       <p className="planet-card__population">Population: {population}</p>
							       <div className="planet-card__spacecrafts">
								       <strong>Spacecrafts on this planet:</strong>
								       {scOnPlanet.length === 0 ? (
									       <span> None</span>
								       ) : (
									       <ul>
										       {scOnPlanet.map(sc => (
											       <li key={sc.id}>{sc.name} (Capacity: {sc.capacity})</li>
										       ))}
									       </ul>
								       )}
							       </div>
						       </div>
					       </div>
				       );
			       })}
		       </div>
	       </div>
       );
};

export default PlanetsPage;
