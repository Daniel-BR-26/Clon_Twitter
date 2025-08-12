import React from 'react';
import { Link } from 'react-router-dom';

const Profile = ({ user }) => {
return (
    <div className="profile-page">
    <h1>Perfil de Usuario</h1>
    {user && (
        <div className="profile-info">
        <p><strong>Usuario:</strong> @{user.username}</p>
        </div>
    )}
    <Link to="/" className="link-button">← Volver al inicio</Link>
    </div>
);
};

export default Profile;