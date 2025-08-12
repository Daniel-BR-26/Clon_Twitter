import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoAsset from '../assets/logo.png';

const Login = ({ onLogin }) => {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState(''); 
const navigate = useNavigate();

const handleSubmit = (e) => {
    e.preventDefault();
    
    const success = onLogin(username, password);

    if (success) {
      navigate('/'); 
    } else {

    setError('Usuario o contraseña incorrectos.');
    }
};

return (
    <div className="login-container">
    <form onSubmit={handleSubmit} className="login-form">
    <div className="logo-container">
      
        <img src={logoAsset} alt="Logo de X" width="50" /> 
        </div>
        <h2>Iniciar Sesión</h2>
        <p>Usa "usuario" y "password123" para entrar.</p>
        
        {error && <p className="error-message">{error}</p>}
        
        <input
        type="text"
        placeholder="Nombre de usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        />
        <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Entrar</button>
    </form>
    </div>
);
};

export default Login;