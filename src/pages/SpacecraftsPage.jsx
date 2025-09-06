import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SpacecraftCard from '../components/SpacecraftCard';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { SpaceTravelContext } from '../context/SpaceTravelContext';
import '../styles/components/SpacecraftsPage.css';


const SpacecraftsPage = () => {
	const { getSpacecrafts, destroySpacecraftById } = useContext(SpaceTravelContext);
	const [spacecrafts, setSpacecrafts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

       useEffect(() => {
	       async function fetchData() {
		       setLoading(true);
		       setError(null);
		       try {
			       const res = await getSpacecrafts();
			       if (res.isError) throw new Error('Failed to load spacecrafts');
			       setSpacecrafts(res.data);
		       } catch (e) {
			       setError(e.message);
		       } finally {
			       setLoading(false);
		       }
	       }
	       fetchData();
       }, []); // Only run once on mount

	const handleView = id => navigate(`/spacecrafts/${id}`);
	const handleDestroy = async id => {
		try {
			await destroySpacecraftById({ id });
			setSpacecrafts(spacecrafts.filter(sc => sc.id !== id));
		} catch (e) {
			setError('Failed to destroy spacecraft.');
		}
	};

	if (loading) return <Loading />;
	if (error) return <Error message={error} />;

	return (
		<div className="spacecrafts-page">
			<h2>All Spacecraft</h2>
			<Link to="/spacecrafts/new" className="spacecrafts-page__build">Build New Spacecraft</Link>
			<div className="spacecrafts-list">
				{spacecrafts.map(sc => (
					<SpacecraftCard key={sc.id} spacecraft={sc} onView={handleView} onDestroy={handleDestroy} />
				))}
			</div>
		</div>
	);
};

export default SpacecraftsPage;
