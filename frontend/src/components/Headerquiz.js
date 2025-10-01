import React from "react";
import { Timer } from "lucide-react";
import '../assests/css/headerquiz.css';
import { useState ,useEffect} from "react";
import { useNavigate } from "react-router-dom";

const HeaderQuiz = ({ timeLeft ,initTimeLeft }) => {
  const [localCompetenceId, setLocalCompetenceId] = useState(null);
 
  useEffect(() => {
    const storedCompetenceId = localStorage.getItem('currentCompetenceId');
    if (storedCompetenceId) {
      setLocalCompetenceId(storedCompetenceId);
    }
  }, []);


  const [Confirmation, setConfirmation] = useState(false);
  const navigate = useNavigate();
  const handleGoBackClick = () => {
    const userConfirmed = window.confirm("Quitter l'exercice ? Votre progression sera perdue.");
    if (userConfirmed) {
      navigate(`/exercices/${localCompetenceId}`);
    } else {
      setConfirmation(false); 
    }
  };
  return (
    <div className="header-quiz">
      <div className="header-contenu">
        <button className="btn-retour" onClick={handleGoBackClick}>
          {/* Bouton de retour avec gestion du clic */}
          <span className="retour-symbole">&lt;</span>
          Retour
        </button>
        <div className="chrono">
          <Timer size={20} className="icon-chrono" />
          <span>{timeLeft}s</span>
        </div>
      </div>
    </div>
  );
};

export default HeaderQuiz;











// import React, { useEffect, useState } from "react";
// import { Timer } from "lucide-react";
// import '../assests/css/headerquiz.css';
// import { Link } from "react-router-dom";
 
// const HeaderQuiz = ({ onTimeUp, timeLeft, competenceId, isLastQuestion }) => {
//   const [localCompetenceId, setLocalCompetenceId] = useState(null);
 
//   useEffect(() => {
//     const storedCompetenceId = localStorage.getItem('currentCompetenceId');
//     if (storedCompetenceId) {
//       setLocalCompetenceId(storedCompetenceId);
//     }
//   }, []);
 
//   return (
//     <header className="header-quiz">
//       <div className="header-contenu">
//       <Link
//         to={`/exercices/${localCompetenceId}`}
//         className="btn-retour text-primary"
//       >
//         <span className="retour-symbole">&lt;</span>
//         <span className="retour">Retour</span>
//       </Link>
 
//       {!isLastQuestion && (
//         <div className="progress-bar">
//           <div
//             className="progress-fill"
//             style={{
//               width: `${(timeLeft / 5) * 100}%`
//             }}
//           />
//         </div>
//       )}
 
//       <div className="chrono">
//         <Timer className="w-5 h-5" />
//         <span>{timeLeft}s</span>
//       </div>
//       </div>
//     </header>
//   );
// };
 
// export default HeaderQuiz;
 
