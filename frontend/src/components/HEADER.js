import React , { useState }  from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import "../assests/css/HeaderFooter.css";
import logo from "../assests/images/logo.png";

export const Header = () => {
  const navigate = useNavigate();
  const etudiant = JSON.parse(localStorage.getItem('etudiant'));
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('etudiant');
    navigate('/login');
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="Logo Nouvlair" className="logo" />
      </div>
      <div className="header-center">
        <span className="student-name">{etudiant?.prenom} {etudiant?.nom}</span>
      </div>
      <div className="header-right">
        <nav> 
          <NavLink to="/" className="AcceuilLink">Accueil</NavLink>

        </nav>
        <div className="profile-dropdown">
          <div className="profile-icon" onClick={toggleDropdown}>
            <i className="fas fa-user-circle"></i>
          </div>
          {showDropdown && (
            <div className="dropdown-content">
              <NavLink to="/historique" onClick={() => setShowDropdown(false)}>Historique</NavLink>
              <button onClick={handleLogout}>Déconnexion</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export const Footer = () => {
  return (
    <footer className="footer">
      <hr className="footer-line" />
      <p className="footer-text">
        2025 Votre Plateforme <span className="footer-brand">NOUVLAIR</span>. Tous droits réservés
      </p>
    </footer>
  );
};