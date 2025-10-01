import React, { useEffect, useState } from "react";
import "../assests/css/exerciceComponent.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faArrowDownWideShort, faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";
 
function Exercices() {
   const { id } = useParams();
  const [exercices, setExercices] = useState([]);
  const [competence, setCompetence] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Ajouter l'état de chargement

  useEffect(() => {
    if (id) {
      localStorage.setItem("currentCompetenceId", id);
      const fetchData = async () => {
        try {
          setIsLoading(true);
          // Récupérer les détails de la compétence
          const competenceResponse = await api.get(`/competences/${id}`);
          setCompetence(competenceResponse.data);
          // Fetch exercises for the competence
          const exercicesResponse = await api.get(`/competences/${id}/exercices`);
          setExercices(exercicesResponse.data);
        } catch (error) {
          console.error('Erreur lors du chargement des données:', error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchData();
    }
  }, [id]);

  if (isLoading) {
    return <div className="loading">Chargement en cours...</div>;
  }
  return (
    <div>
      <div id="RetourAuxCompetence">
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <button id="btnRetourAuxCompetence">
            <FontAwesomeIcon icon={faArrowLeftLong} />
            <span> Retour aux compétences</span>
          </button>
        </Link>
      </div>
 
      <div id="mainExerceces">
        <h1 id="nomFiliere">Filière: {competence?.module?.filiere?.nom || 'Développement Digital'}</h1>
        <h2 id="titreCompetence">
          Exercices de la compétence : <span id="nomCompetence">{competence?.nom || 'Inconnue'}</span>
        </h2>
        <h3 id="textGuide">
          Sélectionnez un exercice pour commencer votre apprentissage !
        </h3>
 
        <div id="exercices">
          {exercices.length > 0 ? (
            exercices.map((exercice) => (
              <div key={exercice.id} id="exerciceComposant" className="exercise-container">
                <div id="exerciceDetail1">
                  <h1 id="exerciceTitre">{exercice.titre}</h1>
                  <div id="exerciceDetail2">
                    <div>
                      <FontAwesomeIcon icon={faClock} />
                      <span id="exerciceDuree">{exercice.dureeMax || 30} min</span>
                    </div>
                    <span id="typeExercice">type: {exercice.type}</span>
                  </div>
                </div>
                <div id="line"></div>
                <div id="exerciceDetail3">
                  <div id="NbrQstComposant">
                    <FontAwesomeIcon icon={faArrowDownWideShort} />
                    <span id="exerciceNbrQst">{exercice.questions_count} questions</span>
                  </div>
                  <Link
                    to={
                      exercice.type === "Mise en Ordre"
                        ? `/ordre/${exercice.type}/${exercice.id}`
                        : exercice.type === "QCM"
                        ? `/quiz/${exercice.type}/${exercice.id}`
                        : exercice.type === "Vertical mise en ordre"
                        ? `/vertical_ordre/${exercice.type}/${exercice.id}`
                        : "/"
                    }
                  >
                    <button id="btnCommencerExercice">commencer</button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>Aucun exercice trouvé.</p>
          )}
        </div>
      </div>
    </div>
  );
}
 
export default Exercices;