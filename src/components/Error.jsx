
import React from 'react';
import '../styles/components/Error.css';

const Error = ({ message }) => (
	<div className="error-message">
		<span>{message}</span>
	</div>
);

export default Error;
