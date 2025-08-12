import React from 'react';
import { Link } from 'react-router-dom';
import logoAsset from '../assets/logo.png';

const NotFound = () => {
return (
    <div className="not-found-page">
        <div className="logo-container">
        <img src={logoAsset} alt="Logo de X" width="60" />
    </div>
    <h1>404 - Página No Encontrada</h1>
    <p>Lo sentimos, la página que estás buscando no existe o fue movida.</p>
    <Link to="/" className="link-button">
        ← Volver al inicio
    </Link>
    </div>
);
};

export default NotFound;