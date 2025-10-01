import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../assests/css/auth.css';

function Register() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    password_confirmation: '',
    date_naissance: '',
    sexe: '',
    pays: '',
    ville: '',
    tel: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/register', formData);
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('etudiant', JSON.stringify(response.data.etudiant));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || "Erreur d'inscription");
    }
  };

  return (
    <div className="auth-container">
      <h2>Inscription</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom</label>
          <input 
            type="text" 
            name="nom" 
            value={formData.nom} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Prénom</label>
          <input 
            type="text" 
            name="prenom" 
            value={formData.prenom} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Mot de passe</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Confirmer le mot de passe</label>
          <input 
            type="password" 
            name="password_confirmation" 
            value={formData.password_confirmation} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Date de naissance</label>
          <input 
            type="date" 
            name="date_naissance" 
            value={formData.date_naissance} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Sexe</label>
          <select name="sexe" value={formData.sexe} onChange={handleChange} required>
            <option value="">Sélectionner</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </div>
        <div className="form-group">
          <label>Pays</label>
          <input 
            type="text" 
            name="pays" 
            value={formData.pays} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Ville</label>
          <input 
            type="text" 
            name="ville" 
            value={formData.ville} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label>Téléphone</label>
          <input 
            type="tel" 
            name="tel" 
            value={formData.tel} 
            onChange={handleChange} 
            required 
          />
        </div>
        <button type="submit">S'inscrire</button>
      </form>
      <p>
        Déjà un compte? <a href="/login">Se connecter</a>
      </p>
    </div>
  );
}

export default Register;