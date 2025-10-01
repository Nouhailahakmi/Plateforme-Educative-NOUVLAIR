import React, { useState, useEffect } from "react";
import { ArrowRight, HelpCircle, CheckCircle2, XCircle, X } from "lucide-react";
import "../assests/css/miseenordre_vertical.css";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

const ExerciceVerticalMiseEnOrdre = () => {
  const [indexQuestionActuelle, setIndexQuestionActuelle] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [elementsDisponibles, setElementsDisponibles] = useState([]);
  const [elementsSelectionnes, setElementsSelectionnes] = useState([]);
  const [elementGlisse, setElementGlisse] = useState(null);
  const [statutElements, setStatutElements] = useState([]);
  const [estVerrouille, setEstVerrouille] = useState(false);
  const [donneesExercice, setDonneesExercice] = useState(null);
  const [afficherBoutonSuivant, setAfficherBoutonSuivant] = useState(false);
  const [survoleZoneDepot, setSurvoleZoneDepot] = useState(false);
  const [reponses, setReponses] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // État de chargement
  const { type, id } = useParams();
  const [localCompetenceId, setLocalCompetenceId] = useState(null);
  const navigate = useNavigate();
  const [originesElements, setOriginesElements] = useState({});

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
          const elementsAleatoires = melanger(response.data.questions[indexQuestionActuelle].items);
          setElementsDisponibles(elementsAleatoires);
          setElementsSelectionnes([]);
          setStatutElements([]);
          setOriginesElements({});
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de l'exercice :", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExercice();
  }, [type, id, indexQuestionActuelle]);

  const melanger = (tableau) => {
    let tableauCopie = [...tableau];
    for (let i = tableauCopie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i   + 1));
      [tableauCopie[i], tableauCopie[j]] = [tableauCopie[j], tableauCopie[i]];
    }
    return tableauCopie;
  };

  const gererDebutGlissementDisponible = (e, index) => {
    if (estVerrouille) {
      e.preventDefault();
      return;
    }
    setElementGlisse({
      source: "disponible",
      item: elementsDisponibles[index],
      index: index
    });
  };

  const gererDebutGlissementSelectionne = (e, index) => {
    if (estVerrouille) {
      e.preventDefault();
      return;
    }
    setElementGlisse({
      source: "selectionne",
      item: elementsSelectionnes[index],
      index: index
    });
  };

  const gererFinGlissement = () => {
    setElementGlisse(null);
  };

  const gererSurvolZoneDepot = (e) => {
    e.preventDefault();
    if (estVerrouille || !elementGlisse) return;
    setSurvoleZoneDepot(true);
  };

  const gererSortieZoneDepot = () => {
    setSurvoleZoneDepot(false);
  };

  const gererDepotZoneDepot = (e) => {
    e.preventDefault();
    if (estVerrouille || !elementGlisse) return;

    if (elementGlisse.source === "disponible") {
      const nouveauxElementsDisponibles = [...elementsDisponibles];
      nouveauxElementsDisponibles.splice(elementGlisse.index, 1);
      setElementsDisponibles(nouveauxElementsDisponibles);

      const nouveauxElementsSelectionnes = [...elementsSelectionnes, elementGlisse.item];
      setElementsSelectionnes(nouveauxElementsSelectionnes);

      setOriginesElements(prev => ({
        ...prev,
        [elementGlisse.item.id]: { 
          index: elementGlisse.index, 
          item: elementGlisse.item 
        }
      }));
    }

    setElementGlisse(null);
    setSurvoleZoneDepot(false);
  };

  const gererDepotSurSelectionne = (e, index) => {
    e.preventDefault();
    if (estVerrouille || !elementGlisse) return;

    if (elementGlisse.source === "disponible") {
      const nouveauxElementsDisponibles = [...elementsDisponibles];
      nouveauxElementsDisponibles.splice(elementGlisse.index, 1);
      setElementsDisponibles(nouveauxElementsDisponibles);

      const nouveauxElementsSelectionnes = [...elementsSelectionnes];
      nouveauxElementsSelectionnes.splice(index, 0, elementGlisse.item);
      setElementsSelectionnes(nouveauxElementsSelectionnes);

      setOriginesElements(prev => ({
        ...prev,
        [elementGlisse.item.id]: { 
          index: elementGlisse.index, 
          item: elementGlisse.item 
        }
      }));
    } else if (elementGlisse.source === "selectionne") {
      const nouveauxElementsSelectionnes = [...elementsSelectionnes];
      nouveauxElementsSelectionnes.splice(elementGlisse.index, 1);
      nouveauxElementsSelectionnes.splice(index, 0, elementGlisse.item);
      setElementsSelectionnes(nouveauxElementsSelectionnes);
    }

    setElementGlisse(null);
  };

  const gererClicElementDisponible = (index) => {
    if (estVerrouille) return;

    const nouveauxElementsDisponibles = [...elementsDisponibles];
    const elementSelectionne = nouveauxElementsDisponibles.splice(index, 1)[0];
    setElementsDisponibles(nouveauxElementsDisponibles);

    const nouveauxElementsSelectionnes = [...elementsSelectionnes, elementSelectionne];
    setElementsSelectionnes(nouveauxElementsSelectionnes);

    setOriginesElements(prev => ({
      ...prev,
      [elementSelectionne.id]: { 
        index, 
        item: elementSelectionne 
      }
    }));
  };

  const renvoiElementVersOrigine = (elementId, indexSelectionne) => {
    if (estVerrouille) return;

    const origine = originesElements[elementId];
    if (!origine) return;

    const nouveauxElementsSelectionnes = [...elementsSelectionnes];
    const elementARetirer = nouveauxElementsSelectionnes.splice(indexSelectionne, 1)[0];
    setElementsSelectionnes(nouveauxElementsSelectionnes);

    const nouveauxElementsDisponibles = [...elementsDisponibles];
    nouveauxElementsDisponibles.push(elementARetirer);
    setElementsDisponibles(nouveauxElementsDisponibles);

    const nouveauxOriginesElements = {...originesElements};
    delete nouveauxOriginesElements[elementId];
    setOriginesElements(nouveauxOriginesElements);
  };

  const verifierOrdre = () => {
    if (!donneesExercice || !donneesExercice.questions || elementsSelectionnes.length === 0) return;

    const questionActuelle = donneesExercice.questions[indexQuestionActuelle];
    const ordreActuel = elementsSelectionnes.map((element) => element.id);

    const nouveauxStatutElements = ordreActuel.map(
      (id, index) => id === questionActuelle.correctOrder[index]
    );
    setStatutElements(nouveauxStatutElements);

    const estToutCorrect = nouveauxStatutElements.every((statut) => statut) && 
                          ordreActuel.length === questionActuelle.correctOrder.length;

    setFeedback({
      type: estToutCorrect ? "success" : "error",
      message: questionActuelle.explanation || (estToutCorrect ? 
        "Excellent! Vous avez correctement ordonné les éléments." : 
        "Pas tout à fait! Vérifiez l'ordre des éléments.")
    });

    if (estToutCorrect) {
      setScore((scorePrecedent) => scorePrecedent + 1);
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
      setIndexQuestionActuelle((indexPrecedent) => indexPrecedent + 1);
      setFeedback(null);
      setStatutElements([]);
      setEstVerrouille(false);
      setAfficherBoutonSuivant(false);
      setElementsDisponibles(melanger(donneesExercice.questions[indexQuestionActuelle + 1].items));
      setElementsSelectionnes([]);
      setOriginesElements({});
    }
  };

  const questionActuelle = donneesExercice?.questions[indexQuestionActuelle];
  const estDerniereQuestion = indexQuestionActuelle === donneesExercice?.questions?.length - 1;

  if (isLoading) {
    return <div className="loading">Chargement en cours...</div>;
  }

  return (
    <div className="conteneur-principal-vertical bg-gray-50">
      <div className="entete-vertical">
        <button className="bouton-retour-vertical" onClick={handleGoBackClick}>
          <span className="retour-symbole-vertical">&lt;</span>
          <span>Retour</span>
        </button>
      </div>
      <main className="contenu-ordre-vertical">
        <div className="conteneur-progression-vertical">
          <div className="texte-progression-vertical">
            <span>Question {indexQuestionActuelle + 1}/{donneesExercice?.questions?.length}</span>
          </div>
          <div className="barre-progression-vertical">
            <div
              className="progression-vertical"
              style={{ width: `${((indexQuestionActuelle + 1) / donneesExercice?.questions?.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="conteneur-question-vertical">
          <div className="carte-question-vertical">
            <div className="entete-question-vertical">
              <div className="icone-question-vertical">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="contenu-question-vertical">
                <h2>{questionActuelle?.title}</h2>
                <p>{questionActuelle?.description}</p>
              </div>
            </div>
          </div>

          <div className="instruction-vertical">
            <p>Remettez les éléments dans l'ordre.</p>
          </div>

          <div>
            <div 
              className={`zone-selection-verticale ${survoleZoneDepot ? 'survole' : ''} ${elementsSelectionnes.length === 0 ? 'vide' : ''}`}
              onDragOver={gererSurvolZoneDepot}
              onDragLeave={gererSortieZoneDepot}
              onDrop={gererDepotZoneDepot}
            >
              {elementsSelectionnes.length === 0 ? (
                <div className="texte-selection-vide">Sélectionnez le premier élément.</div>
              ) : (
                elementsSelectionnes.map((element, index) => (
                  <div
                    key={`${element.id}-selected-${index}`}
                    draggable={!estVerrouille}
                    className={`element-selectionne ${estVerrouille ? "verrouille-vertical" : ""} 
                      ${statutElements[index] === true ? "correct-vertical" : ""} 
                      ${statutElements[index] === false ? "incorrect-vertical" : ""}`}
                    onDragStart={(e) => gererDebutGlissementSelectionne(e, index)}
                    onDragEnd={gererFinGlissement}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => gererDepotSurSelectionne(e, index)}
                  >
                    <div className="contenu-element-vertical">
                      <div className="texte-element-vertical">
                        {element.text}
                      </div>
                      {!estVerrouille && (
                        <div 
                          className="bouton-supprimer-element"
                          onClick={(e) => {
                            e.stopPropagation();
                            renvoiElementVersOrigine(element.id, index);
                          }}
                        >
                          <X size={16} className="icone-supprimer" />
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="elements-disponibles-container">
              {elementsDisponibles.map((element, index) => (
                <div
                  key={`${element.id}-available-${index}`}
                  draggable={!estVerrouille}
                  className="element-disponible"
                  onClick={() => gererClicElementDisponible(index)}
                  onDragStart={(e) => gererDebutGlissementDisponible(e, index)}
                  onDragEnd={gererFinGlissement}
                >
                  <div className="contenu-element-vertical">
                    <div className="texte-element-vertical">
                      {element.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {feedback && (
            <div
              className={`carte-feedback-vertical ${feedback.type === "success" ? "correct-vertical" : "wrong-vertical"}`}
            >
              <div className="feedback-container-vertical">
                <div
                  className={`feedback-icon-container-vertical ${feedback.type === "success" ? "correct-vertical" : "wrong-vertical"}`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="icone-vertical" />
                  ) : (
                    <XCircle className="icone-vertical" />
                  )}
                </div>
                <div className="feedback-text-vertical">
                  <h3>
                    {feedback.type === "success"
                      ? "Excellent ! Vous avez bien organisé la syntaxe"
                      : "Pas tout à fait..."}
                  </h3>
                  <p>{feedback.message}</p>
                </div>
              </div>
            </div>
          )}
          <div className="pied-de-page-vertical">
            <div className="pointage-vertical">
              <CheckCircle2 className="icone-pointage-vertical w-5 h-5" />
              <span>Score: {score}/{donneesExercice?.questions?.length}</span>
            </div>
            <div className="boutons-pied-de-page-vertical">
              {!afficherBoutonSuivant ? (
                <button className="bouton-verifier-vertical" onClick={verifierOrdre}>
                  Valider
                  <CheckCircle2 className="icone-vertical" size={20} />
                </button>
              ) : estDerniereQuestion ? (
                <Link
                  to="/resultat"
                  state={{
                    score: score,
                    questionActuelle: indexQuestionActuelle + 1,
                    reponses
                  }}
                  style={{ textDecoration: "none"}}
                  className="bouton-suivant-vertical"
                >
                  Terminer l'exercice
                  <ArrowRight className="w-4 h-4 icone-vertical" />
                </Link>
              ) : (
                <button className="bouton-suivant-vertical" onClick={gererSuivant}>
                  Question Suivante
                  <ArrowRight className="w-4 h-4 icone-vertical" />
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExerciceVerticalMiseEnOrdre;