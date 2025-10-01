import React, { useState, useEffect } from 'react';
import '../assests/css/recherchestyle.css';
import '../assests/css/recherchestyle.css'; // Importer le CSS pour l'indicateur
import api from "../api/api";
import { Link } from 'react-router-dom';

export default function PlateformeEducation() {
  const [requeteRecherche, setRequeteRecherche] = useState('');
  const [matiereSelectionnee, setMatiereSelectionnee] = useState(null);
  const [filieres, setFilieres] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Ajouter l'état de chargement

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/filieres');
        setFilieres(response.data);
        setMatieres(response.data[0]?.modules || []); 
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const gererSelectionMatiere = (matiereId) => {
    setMatiereSelectionnee(matiereId === matiereSelectionnee ? null : matiereId);
  };

  function obtenirMatieresFiltrees() {
    if (!requeteRecherche) return matieres;
    
    const recherche = requeteRecherche.toLowerCase();
    return matieres.filter(matiere => 
      matiere.nom.toLowerCase().includes(recherche)
    );
  }

  function obtenirCompetencesAAfficher() {
    if (matiereSelectionnee) {
      const matiere = matieres.find(m => m.id === matiereSelectionnee);
      return matiere ? matiere.competences : [];
    }
    return [];
  }

  if (isLoading) {
    return <div className="loading">Chargement en cours...</div>;
  }

  return (
    <div className="container">
      <h1 className="header-title">
        Accédez facilement aux matières et aux compétences associées
      </h1>
      <p className="header-description">
        Notre plateforme vous permet de rechercher des matières et d'explorer les compétences
      </p>

      <div className="main-area">
        <div className="search-container">
          <input type="text"
            className="search-input"
            placeholder="Rechercher une matière..."
            value={requeteRecherche}
            onChange={(evenement) => setRequeteRecherche(evenement.target.value)}
          />
        </div>

        <div className="grid-container">
          {/* Liste des matières */}
          <div>
            <button className="section-button">
              Matières
            </button>
            <div className="item-list">
              {obtenirMatieresFiltrees().map((matiere) => (
                <div key={matiere.id} className={`list-item ${matiereSelectionnee === matiere.id ? 'selected' : ''}`}
                  onClick={() => gererSelectionMatiere(matiere.id)}
                >
                  <div>
                    {matiere.nom}
                    <div className="item-description">{matiere.description}</div>
                  </div>
                  <span className={`item-arrow ${matiereSelectionnee === matiere.id ? 'rotated' : ''}`}>
                    ›
                  </span>
                </div>
              ))}
              {requeteRecherche && obtenirMatieresFiltrees().length === 0 && (
                <div className="default-message">
                  Aucune matière trouvée pour "{requeteRecherche}"
                </div>
              )}
            </div>
          </div>

          {/* Liste des compétences */}
          <div>
            <button className="section-button">
              Compétences
            </button>
            <div className="item-list">
              {obtenirCompetencesAAfficher().map((competence) => {
                const url = "/exercices/" + competence.id;
                return (
                  <Link to={url} key={competence.id}>
                    <div className="list-item">
                      <div>
                        {competence.nom}
                        <div className="item-description">{competence.description}</div>
                      </div>
                      <span className="item-arrow">›</span>
                    </div>
                  </Link>
                );
              })}

              {!matiereSelectionnee ? (
                <div className="default-message">
                  Sélectionnez une matière pour voir ses compétences
                </div>
              ) : obtenirCompetencesAAfficher().length === 0 && (
                <div className="default-message">
                  Aucune compétence pour cette matière
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}