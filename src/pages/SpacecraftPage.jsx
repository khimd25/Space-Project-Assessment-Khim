import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { SpaceTravelContext } from '../context/SpaceTravelContext';

const SpacecraftPage = () => {
	const { id } = useParams();
	const { getSpacecraftById } = useContext(SpaceTravelContext);
	const [spacecraft, setSpacecraft] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	useEffect(() => {
		async function fetchData() {
			setLoading(true);
			setError(null);
			try {
				const res = await getSpacecraftById({ id });
				if (res.isError) throw new Error('Failed to load spacecraft');
				setSpacecraft(res.data);
			} catch (e) {
				setError(e.message);
			} finally {
				setLoading(false);
			}
		}
		fetchData();
	}, [id, getSpacecraftById]);

	if (loading) return <Loading />;
	if (error) return <Error message={error} />;
	if (!spacecraft) return <div>No spacecraft found.</div>;

	return (
		<div className="spacecraft-page">
			<button onClick={() => navigate(-1)}>&larr; Back</button>
			<h2>{spacecraft.name}</h2>
			<img src={spacecraft.pictureUrl?.[0] || '/default-spacecraft.png'} alt={spacecraft.name} className="spacecraft-page__image" />
			<p><strong>Description:</strong> {spacecraft.description}</p>
			<p><strong>Capacity:</strong> {spacecraft.capacity}</p>
			<p><strong>Current Location (Planet ID):</strong> {spacecraft.currentLocation}</p>
		</div>
	);
};

export default SpacecraftPage;
