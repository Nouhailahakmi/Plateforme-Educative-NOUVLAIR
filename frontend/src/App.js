import ExercicesComponent from "./GlobalComposant/Cmp_Exercices";
import MatieresComponent from "./GlobalComposant/Cmp_matiere";
import Interface from "./GlobalComposant/pageInterface";
import { Route, Routes } from "react-router-dom";
import React from "react";
import Cmp_ResultatExercice from "./GlobalComposant/Cmp_ResultatExercice";
import Interface_ordre from "./GlobalComposant/Cmp_miseenordre";
import Interface_ordre_vertical from "./GlobalComposant/Cmp_MiseEnOrdre_Vertical";
import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectedRoute';
import HistoriqueComponent from "./GlobalComposant/Cmp_historique";
function App() {
  return (
    <>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> 

       <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MatieresComponent />} />
        <Route path="/exercices/:id" element={<ExercicesComponent />} />

        <Route path="quiz/:type/:id" element={<Interface />} />

        <Route path="ordre/:type/:id" element={<Interface_ordre />} />

        <Route path="vertical_ordre/:type/:id" element={<Interface_ordre_vertical/>} />
        
        <Route path="resultat" element={<Cmp_ResultatExercice />} />

        <Route path="/historique" element={<HistoriqueComponent />} />

        <Route path="/historique/exercice/:exerciceId" element={<HistoriqueComponent />} />
        
        <Route path="/historique/:exerciceId" element={<HistoriqueComponent />} />
       </Route>
      </Routes>
    </>
  );
}

export default App;
