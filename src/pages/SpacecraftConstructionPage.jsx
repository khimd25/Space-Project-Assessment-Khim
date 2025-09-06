import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { SpaceTravelContext } from '../context/SpaceTravelContext';
import '../styles/global.css';
import '../styles/components/SpacecraftCard.css';
import '../styles/components/SpacecraftConstructionPage.css';

const SpacecraftConstructionPage = () => {
	const { buildSpacecraft } = useContext(SpaceTravelContext);
	const [form, setForm] = useState({ name: '', capacity: '', description: '', pictureUrl: '' });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const navigate = useNavigate();

	const handleChange = e => {
		const { name, value } = e.target;
		setForm(f => ({ ...f, [name]: value }));
	};

       const handleSubmit = async e => {
	       e.preventDefault();
	       setError(null);
	       if (!form.name || !form.capacity || !form.description) {
		       setError('Name, capacity, and description are required.');
		       return;
	       }
	       setLoading(true);
	       try {
		       await buildSpacecraft(
			       form.name,
			       Number(form.capacity),
			       form.description,
			       form.pictureUrl ? [form.pictureUrl] : []
		       );
		       navigate('/spacecrafts');
	       } catch (e) {
		       setError('Failed to create spacecraft.');
	       } finally {
		       setLoading(false);
	       }
       };

	return (
		   <div className="spacecraft-construction-container">
			   <h2 className="spacecraft-construction-title">Build New Spacecraft</h2>
			   <form onSubmit={handleSubmit} className="spacecraft-construction-form">
				   <label className="spacecraft-construction-label">
					   Name*
					   <input className="spacecraft-construction-input" name="name" value={form.name} onChange={handleChange} required />
				   </label>
				   <label className="spacecraft-construction-label">
					   Capacity*
					   <input className="spacecraft-construction-input" name="capacity" type="number" min="1" value={form.capacity} onChange={handleChange} required />
				   </label>
				   <label className="spacecraft-construction-label">
					   Description*
					   <textarea className="spacecraft-construction-textarea" name="description" value={form.description} onChange={handleChange} required />
				   </label>
				   <label className="spacecraft-construction-label">
					   Picture URL
					   <input className="spacecraft-construction-input" name="pictureUrl" value={form.pictureUrl} onChange={handleChange} />
				   </label>
				   {error && <div className="spacecraft-construction-error">{error}</div>}
				   <div className="spacecraft-construction-btns">
					   <button type="button" className="spacecraft-construction-btn cancel" onClick={() => navigate(-1)}>&larr; Cancel</button>
					   <button type="submit" className="spacecraft-construction-btn" disabled={loading}>Build</button>
				   </div>
				   {loading && <Loading />}
			   </form>
		   </div>
	);
};

export default SpacecraftConstructionPage;
