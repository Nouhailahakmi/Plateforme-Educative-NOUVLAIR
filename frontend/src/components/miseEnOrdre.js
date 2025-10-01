import React, { useState, useEffect } from "react";
import { ArrowRight, HelpCircle, CheckCircle2, XCircle } from "lucide-react";
import "../assests/css/miseenordre.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../api/api";




const ExerciceMiseEnOrdre = () => {
  const [indexQuestionActuelle, setIndexQuestionActuelle] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [elements, setElements] = useState([]);
  const [elementGlisse, setElementGlisse] = useState(null);
  const [statutElements, setStatutElements] = useState([]);
  const [estVerrouille, setEstVerrouille] = useState(false);
  const [donneesExercice, setDonneesExercice] = useState(null);
  const [afficherBoutonSuivant, setAfficherBoutonSuivant] = useState(false);
  const [reponses, setReponses] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // État de chargement
  const { type, id } = useParams();
  const [localCompetenceId, setLocalCompetenceId] = useState(null);
  const navigate = useNavigate();

  // Fonction pour mélanger un tableau (Fisher-Yates shuffle)
  const melanger = (tableau) => {
    let tableauCopie = [...tableau];
    for (let i = tableauCopie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tableauCopie[i], tableauCopie[j]] = [tableauCopie[j], tableauCopie[i]];
    }
    return tableauCopie;
  };

  useEffect(() => {
    const storedCompetenceId = localStorage.getItem('currentCompetenceId');
    if (storedCompetenceId) {
      setLocalCompetenceId(storedCompetenceId);
    }
  }, []);

  const handleGoBackClick = () => {
    const userConfirmed = window.confirm("Quitter l'exercice ? Votre progression sera perdue.");
    if (userConfirmed) {
      navigate(`/exercices/${localCompetenceId}`);
    }
  };

  useEffect(() => {
    localStorage.setItem("currentTypeExercice", type);
    localStorage.setItem("currentIdExercice", id);
    const fetchExercice = async () => {
      try {
        setIsLoading(true);
        const response = await api.get(`/exercices/${id}`);
        console.log("Full API Response:", response.data);
        setDonneesExercice(response.data);
        if (response.data.questions && response.data.questions[indexQuestionActuelle]) {
          // Mélanger les éléments avant de les définir
          const elementsMelanges = melanger(response.data.questions[indexQuestionActuelle].items);
          setElements(elementsMelanges);
          setStatutElements(new Array(elementsMelanges.length).fill(null));
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de l'exercice :", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExercice();
  }, [type, id, indexQuestionActuelle]);

  const gererDebutGlissement = (e, index) => {
    if (estVerrouille) {
      e.preventDefault();
      return;
    }
    setElementGlisse(elements[index]);
  };

  const gererFinGlissement = () => {
    setElementGlisse(null);
  };

  const gererGlissementSur = (e, index) => {
    e.preventDefault();
    if (estVerrouille || !elementGlisse) return;

    const nouveauxElements = [...elements];
    const indexGlisse = elements.findIndex(
      (element) => element.id === elementGlisse.id
    );
    nouveauxElements.splice(indexGlisse, 1);
    nouveauxElements.splice(index, 0, elementGlisse);
    setElements(nouveauxElements);
  };

  const verifierOrdre = () => {
    if (!donneesExercice || !donneesExercice.questions) return;

    const questionActuelle = donneesExercice.questions[indexQuestionActuelle];
    const ordreActuel = elements.map((element) => element.id);

    const nouveauxStatutElements = ordreActuel.map(
      (id, index) => id === questionActuelle.correctOrder[index]
    );
    setStatutElements(nouveauxStatutElements);

    const estToutCorrect = nouveauxStatutElements.every((statut) => statut);

    setFeedback({
      type: estToutCorrect ? "success" : "error",
      message: questionActuelle.explanation
    });

    if (estToutCorrect) {
      setScore((prevScore) => prevScore + 1);
    }

    setReponses(prev => [
      ...prev,
      {
        question_id: questionActuelle.id,
        enonce: ordreActuel.join(', '),
        estcorrecte: estToutCorrect,
        duree: 30,
        score: estToutCorrect ? 1.0 : 0.0,
        order: indexQuestionActuelle + 1
      }
    ]);

    setEstVerrouille(true);
    setAfficherBoutonSuivant(true);
  };

  const gererSuivant = () => {
    if (
      donneesExercice &&
      indexQuestionActuelle < donneesExercice.questions.length - 1
    ) {
      setIndexQuestionActuelle((prevIndex) => prevIndex + 1);
      // Mélanger les éléments de la question suivante
      const elementsMelanges = melanger(donneesExercice.questions[indexQuestionActuelle + 1].items);
      setElements(elementsMelanges);
      setFeedback(null);
      setStatutElements(new Array(elementsMelanges.length).fill(null));
      setEstVerrouille(false);
      setAfficherBoutonSuivant(false);
    }
  };

  const questionActuelle = donneesExercice?.questions[indexQuestionActuelle];
  const estDerniereQuestion = indexQuestionActuelle === donneesExercice?.questions?.length - 1;

  if (isLoading) {
    return <div className="loading">Chargement en cours...</div>;
  }

  return (
    <div className="conteneur-principal bg-gray-50">
      <div className="entete">
        <button className="bouton-retour" onClick={handleGoBackClick}>
          <span className="retour-symbole">&lt;</span>
          <span>Retour</span>
        </button>
      </div>
      <main className="contenu-ordre">
        <div className="conteneur-progression">
          <div className="texte-progression">
            <span>Question {indexQuestionActuelle + 1}/{donneesExercice?.questions?.length}</span>
          </div>
          <div className="barre-progression">
            <div
              className="progression"
              style={{ width: `${((indexQuestionActuelle + 1) / donneesExercice?.questions?.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="conteneur-question">
          <div className="carte-question">
            <div className="entete-question">
              <div className="icone-question">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="contenu-question">
                <h2>{questionActuelle?.title}</h2>
                <p>{questionActuelle?.description || "Remettez les étapes dans l'ordre correct."}</p>
              </div>
            </div>
          </div>

          <div className="instruction">
            <p>Glissez et déposez les éléments pour les mettre dans l'ordre correct.</p>
          </div>

          <div className="conteneur-elements">
            {elements.map((element, index) => (
              <div
                key={element.id}
                draggable={!estVerrouille}
                onDragStart={(e) => gererDebutGlissement(e, index)}
                onDragEnd={gererFinGlissement}
                onDragOver={(e) => gererGlissementSur(e, index)}
                className={`element-glissable ${estVerrouille ? "verrouille" : ""} ${
                  statutElements[index] === true ? "correct" : ""
                } ${statutElements[index] === false ? "incorrect" : ""}`}
              >
                <div className="contenu-element">
                  <span className={`numero-element ${
                    statutElements[index] === true ? "correct" : 
                    statutElements[index] === false ? "wrong" : ""
                  }`}>
                    {index + 1}
                  </span>
                  <div className="texte-element">
                    {element.text}
                    {element.description && (
                      <div className="description-style">
                       <div className="description-style1">{element.description}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {feedback && (
            <div
              className={`carte-feedback ${
                feedback.type === "success" ? "correct" : "wrong"
              }`}
            >
              <div className="feedback-container">
                <div
                  className={`feedback-icon-container ${
                    feedback.type === "success" ? "correct" : "wrong"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="icone" />
                  ) : (
                    <XCircle className="icone" />
                  )}
                </div>
                <div className="feedback-text">
                  <h3>
                    {feedback.type === "success"
                      ? "Excellent ! Vous avez bien organisé les éléments."
                      : "Pas tout à fait..."}
                  </h3>
                  <p>{feedback.message}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="pied-de-page">
          <div className="pointage">
            <CheckCircle2 className="icone-pointage w-5 h-5" />
            <span>Score: {score}/{donneesExercice?.questions?.length}</span>
          </div>
          <div className="boutons-pied-de-page">
            {!afficherBoutonSuivant ? (
              <button className="bouton-verifier" onClick={verifierOrdre}>
                Valider
                <CheckCircle2 className="icone" size={20} />
              </button>
            ) : estDerniereQuestion ? (
              <Link
                to="/resultat"
                state={{
                  score: score,
                  questionActuelle: indexQuestionActuelle + 1,
                  reponses
                }}
                style={{ textDecoration: "none" }}
                className="bouton-suivant"
              >
                Terminer l'exercice
                <ArrowRight className="w-4 h-4 icone" />
              </Link>
            ) : (
              <button className="bouton-suivant" onClick={gererSuivant}>
                Question Suivante
                <ArrowRight className="w-4 h-4 icone" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExerciceMiseEnOrdre;