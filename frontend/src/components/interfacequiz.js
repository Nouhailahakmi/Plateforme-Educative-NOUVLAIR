import React, { useState, useEffect, useRef } from "react";
import { HelpCircle, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import HeaderQuiz from "./Headerquiz";
import "../assests/css/Interfacequiz.css";
import api from "../api/api";

const InterfaceQuiz = () => {
  const [questionActuelle, setQuestionActuelle] = useState(0);
  const [reponseSelectionnee, setReponseSelectionnee] = useState(null);
  const [aRepondu, setARepondu] = useState(false);
  const [score, setScore] = useState(0);
  const initTimeLeft = 30; // Durée initiale par question (en secondes)
  const [timeLeft, setTimeLeft] = useState(initTimeLeft);
  const [competenceId, setCompetenceId] = useState(null);
  const [donneesExercice, setDonneesExercice] = useState(null);
  const [reponses, setReponses] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // État pour l'indicateur de chargement
  const feedbackRef = useRef(null);
  const { type, id } = useParams();

  useEffect(() => {
    localStorage.setItem("currentTypeExercice", type);
    localStorage.setItem("currentIdExercice", id);
    const fetchExercice = async () => {
      try {
        setIsLoading(true);
        const response = await api.get(`/exercices/${id}`);
        console.log("Full API Response:", response.data);
        setDonneesExercice(response.data);
      } catch (error) {
        console.error("Erreur lors de la récupération de l'exercice:", error.response || error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchExercice();
  }, [type, id]);

  useEffect(() => {
    const storedCompetenceId = localStorage.getItem("currentCompetenceId");
    if (storedCompetenceId) setCompetenceId(storedCompetenceId);
  }, []);

  useEffect(() => {
    if (timeLeft > 0 && !aRepondu) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            if (!isLastQuestion) passerQuestionSuivante();
            return isLastQuestion ? 0 : initTimeLeft;
          }
          return prevTime - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, aRepondu]);

  const gererSelectionReponse = (idReponse) => {
    if (!aRepondu) setReponseSelectionnee(idReponse);
  };

  const verifierReponse = () => {
    if (!reponseSelectionnee || aRepondu) return;
    setARepondu(true);
    const reponseCorrecte = donneesExercice?.questions[questionActuelle].items.find(r => r.estcorrect);
    const estCorrect = reponseCorrecte && reponseCorrecte.id === reponseSelectionnee;
    if (estCorrect) {
      setScore((prev) => prev + 1);
    }

    const selectedReponse = donneesExercice?.questions[questionActuelle].items.find(r => r.id === reponseSelectionnee);
    setReponses(prev => [
      ...prev,
      {
        question_id: donneesExercice?.questions[questionActuelle].id,
        enonce: selectedReponse?.text || 'Aucune réponse',
        estcorrecte: estCorrect,
        duree: initTimeLeft - timeLeft,
        score: estCorrect ? 1.0 : 0.0,
        order: questionActuelle + 1
      }
    ]);

    setTimeout(() =>
      feedbackRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    );
  };

  const passerQuestionSuivante = () => {
    if (!isLastQuestion) {
      setQuestionActuelle((prev) => prev + 1);
      setReponseSelectionnee(null);
      setARepondu(false);
      setTimeLeft(initTimeLeft);
    }
  };

  const questions = donneesExercice?.questions || [];
  const totalQuestions = questions.length;
  const isLastQuestion = questionActuelle === totalQuestions - 1;
  const donneesQuestionActuelle = questions[questionActuelle];

  if (isLoading) {
    return <div className="loading">Chargement en cours...</div>;
  }

  return (
    <div className="conteneur-quiz">
      <HeaderQuiz timeLeft={timeLeft} initTimeLeft={initTimeLeft} />
      <main className="contenu-quiz">
        {questions.length === 0 ? (
          <div className="message-aucune-question">
            <h2>Aucune question disponible pour ce quiz.</h2>
            <Link to="/" className="bouton-retour">
              Retour à l'accueil
            </Link>
          </div>
        ) : (
          <>
            <div className="conteneur-progression">
              <div className="en-tete-progression">
                <span>
                  Question {questionActuelle + 1}/{totalQuestions}
                </span>
              </div>
              <div className="barre-progression">
                <div
                  className="remplissage-progression"
                  style={{
                    width: `${((questionActuelle + 1) / totalQuestions) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="carte-question">
              <div className="question-header">
                <div className="question-icon-container">
                  <HelpCircle className="icone" />
                </div>
                <div className="question-text-container">
                  <h2 className="titre-question">
                    {donneesQuestionActuelle?.title}
                  </h2>
                  <p className="sous-titre">Choisissez la meilleure réponse</p>
                </div>
              </div>

              <div className="conteneur-reponses">
                {donneesQuestionActuelle?.items.map((reponse, index) => {
                  const estSelectionnee = reponseSelectionnee === reponse.id;
                  const afficherCorrecte = aRepondu && reponse.estcorrect;
                  const afficherIncorrecte = aRepondu && estSelectionnee && !reponse.estcorrect;

                  return (
                    <button
                      key={reponse.id}
                      onClick={() => gererSelectionReponse(reponse.id)}
                      className={`bouton-reponse ${estSelectionnee ? "selectionnee" : ""} ${afficherCorrecte ? "correct" : ""} ${afficherIncorrecte ? "wrong" : ""}`}
                      disabled={aRepondu}
                    >
                      <div className="flex items-center">
                        <span className="numero-reponse">{index + 1}</span>
                        <span>{reponse.text}</span>
                      </div>
                      {aRepondu &&
                        (reponse.estcorrect ? (
                          <CheckCircle2 className="icone" />
                        ) : (
                          afficherIncorrecte && <XCircle className="icone" />
                        ))}
                    </button>
                  );
                })}
              </div>
            </div>

            {aRepondu && (
              <div
                ref={feedbackRef}
                className={`carte-feedback ${reponseSelectionnee === donneesQuestionActuelle?.items.find(r => r.estcorrect)?.id ? "correct" : "wrong"}`}
              >
                <div className="feedback-container">
                  <div
                    className={`feedback-icon-container ${reponseSelectionnee === donneesQuestionActuelle?.items.find(r => r.estcorrect)?.id ? "correct" : "wrong"}`}
                  >
                    {reponseSelectionnee === donneesQuestionActuelle?.items.find(r => r.estcorrect)?.id ? (
                      <CheckCircle2 className="icone" />
                    ) : (
                      <XCircle className="icone" />
                    )}
                  </div>
                  <div className="feedback-text">
                    <h3>
                      {reponseSelectionnee === donneesQuestionActuelle?.items.find(r => r.estcorrect)?.id ? "Excellent !" : "Pas tout à fait..."}
                    </h3>
                    <p>{donneesQuestionActuelle?.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="action-row">
              <div className="element-statistiques">
                <CheckCircle2 className="icone" />
                <span>
                  Score: {score}/{questionActuelle + 1}
                </span>
              </div>

              <div className="conteneur-navigation">
                {reponseSelectionnee && !aRepondu && (
                  <button onClick={verifierReponse} className="bouton-verifier">
                    Valider
                    <CheckCircle2 className="icone" size={20} />
                  </button>
                )}

                {aRepondu &&
                  (isLastQuestion ? (
                    <Link
                      to="/resultat"
                      state={{ score, questionActuelle: questionActuelle + 1, reponses }}
                      style={{ textDecoration: "none" }}
                      className="bouton-quiz"
                    >
                      Terminer le Quiz
                      <ArrowRight className="icone" />
                    </Link>
                  ) : (
                    <button
                      onClick={passerQuestionSuivante}
                      className="bouton-quiz"
                    >
                      Question Suivante
                      <ArrowRight className="icone" />
                    </button>
                  ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default InterfaceQuiz;