import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faCheck } from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation, useNavigate, NavLink } from "react-router-dom";
import api from '../api/api';
import "../assests/css/resultatExercice.css";
import "../assests/css/historique.css"; // Importer le CSS pour l'indicateur

export default function ResultatExercice() {
  const location = useLocation();
  const navigate = useNavigate();
  const [tentativeId, setTentativeId] = useState(null);
  const [score, setScore] = useState(location?.state?.score || 0);
  const [questionActuelle, setQuestionActuelle] = useState(location?.state?.questionActuelle || 0);
  const [error, setError] = useState('');
  const [reponses, setReponses] = useState(location?.state?.reponses || []);
  const [isHistoricalAttempt, setIsHistoricalAttempt] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Ajouter l'état de chargement
  const [competenceId, setCompetenceId] = useState(null);
  const [exerciceType, setExerciceType] = useState(null);
  const [exerciceId, setExerciceId] = useState(null);

  // Calculer le score en pourcentage
  const totalScore = isHistoricalAttempt ? score : questionActuelle ? (score / questionActuelle) * 100 : 0;
  const isValide = totalScore >= 70;

  useEffect(() => {
    const storedCompetenceId = localStorage.getItem("currentCompetenceId");
    if (storedCompetenceId) setCompetenceId(storedCompetenceId);
  }, []);

  useEffect(() => {
    const storedExerciceType = localStorage.getItem("currentTypeExercice");
    if (storedExerciceType) setExerciceType(storedExerciceType);
  }, []);

  useEffect(() => {
    const storedExerciceId = localStorage.getItem("currentIdExercice");
    if (storedExerciceId) setExerciceId(storedExerciceId);
  }, []);

  useEffect(() => {
    if (exerciceId && questionActuelle) {
      console.log(`💾 Sauvegarde des scores pour Exercice ID: ${exerciceId}`);
      localStorage.setItem(`score_${exerciceId}`, score);
      localStorage.setItem(`questions_${exerciceId}`, questionActuelle);
    }
  }, [exerciceId, score, questionActuelle]);

  useEffect(() => {
    console.log('Réponses reçues dans ResultatExercice:', reponses);
    const queryParams = new URLSearchParams(location.search);
    const tentativeParam = queryParams.get('tentative');

    const enregistrerOuChargerTentative = async () => {
      try {
        setIsLoading(true);
        if (tentativeParam) {
          setIsHistoricalAttempt(true);
          const response = await api.get(`/tentatives/${tentativeParam}`);
          setTentativeId(response.data.id);
          setScore(response.data.score);
          setQuestionActuelle(response.data.questions_count);
          setReponses(response.data.reponseEtudiants || []);
        } else {
          setIsHistoricalAttempt(false);
          const exerciceId = localStorage.getItem("currentIdExercice");
          if (!exerciceId || !questionActuelle || !reponses.length) {
            console.error('Données manquantes:', { exerciceId, totalScore, questionActuelle, reponses });
            setError('Erreur: Données d\'exercice ou réponses manquantes.');
            return;
          }
          const percentageScore = questionActuelle ? (score / questionActuelle) * 100 : 0;
          const payload = {
            exercice_id: parseInt(exerciceId),
            score: percentageScore,
            questions_count: questionActuelle,
            reponses: reponses.map(r => ({
              question_id: r.question_id,
              enonce: r.enonce,
              estcorrecte: r.estcorrecte,
              duree: r.duree,
              score: r.score,
              order: r.order
            }))
          };
          console.log('Envoi au serveur:', payload);
          const response = await api.post('/tentatives', payload);
          console.log('Réponse du serveur:', response.data);
          setTentativeId(response.data.id);
        }
      } catch (error) {
        console.error('Erreur lors du traitement de la tentative:', error.response?.data || error);
        setError(tentativeParam ? 'Impossible de charger les détails de la tentative.' : 'Erreur lors de l\'enregistrement de la tentative.');
      } finally {
        setIsLoading(false);
      }
    };
    enregistrerOuChargerTentative();
  }, [location.search, score, questionActuelle, reponses]);

  if (isLoading) {
    return <div className="loading">Chargement en cours...</div>;
  }

  return (
    <div className="resultatExercice">
      {error && <p className="error">{error}</p>}
      <p>Votre résultat est {Math.round(totalScore)}%</p>
      {!isValide ? (
        <>
          <p>Vous devez obtenir au moins 70 % pour réussir.</p>
          <FontAwesomeIcon icon={faXmark} className="icon faX_Icon" />
          <p>Ce n'est qu'une étape. L'échec est le premier pas vers la réussite. Reprends et essaie encore !</p>
        </>
      ) : (
        <>
          <FontAwesomeIcon icon={faCheck} className="icon faCheck_Icon" />
          <p>Félicitations ! Tu as bien travaillé, continue comme ça !</p>
        </>
      )}
      <div className="btn_container">
        <Link
          to={
            exerciceType === "Mise en Ordre"
              ? `/ordre/${exerciceType}/${exerciceId}`
              : exerciceType === "QCM"
              ? `/quiz/${exerciceType}/${exerciceId}`
              : exerciceType === "Vertical mise en ordre"
              ? `/vertical_ordre/${exerciceType}/${exerciceId}`
              : "/"
          }
        >
          <button className={isValide ? "btn btn_isValide" : "btn btn_isNotValide"}>
            Réessayer
          </button>
        </Link>
        <Link to={`/exercices/${competenceId}`}>
          <button className={isValide ? "btn btn_isNotValide" : "btn btn_isValide"}>
            Continuer
          </button>
        </Link>
      </div>
      <div className="exercise-history-link">
        <NavLink to={`/historique/exercice/${exerciceId}`}>
          <button className="btn_historique">
            Voir l'historique de cet exercice
          </button>
        </NavLink>
      </div>
    </div>
  );
}