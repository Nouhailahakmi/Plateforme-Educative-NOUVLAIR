import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faTimesCircle, faList } from '@fortawesome/free-solid-svg-icons';
import api from '../api/api';
import '../assests/css/historique.css';

function Historique() {
  const { exerciceId } = useParams();
  const [tentatives, setTentatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const [modules, setModules] = useState([]);
  const [competences, setCompetences] = useState([]);
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedCompetence, setSelectedCompetence] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  // Fetch modules and competences for filters
  useEffect(() => {
    const fetchFilters = async (retries = 3, delay = 1000) => {
      try {
        const moduleResponse = await api.get('/modules');
        setModules(Array.isArray(moduleResponse.data) ? moduleResponse.data : []);
        const competenceResponse = await api.get('/competences');
        setCompetences(Array.isArray(competenceResponse.data) ? competenceResponse.data : []);
      } catch (error) {
        console.error('Error fetching filters:', {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data
        });
        if (retries > 0) {
          console.log(`Retrying fetchFilters (${retries} attempts left)...`);
          setTimeout(() => fetchFilters(retries - 1, delay * 2), delay);
        } else {
          setError('Impossible de charger les filtres. Veuillez vérifier votre connexion ou réessayer plus tard.');
        }
      }
    };
    fetchFilters();
  }, []);

  // Fetch attempts based on filters and exerciceId
  useEffect(() => {
    const fetchTentatives = async (retries = 3, delay = 1000) => {
      try {
        setLoading(true);
        let endpoint = exerciceId ? `/tentatives/exercice/${exerciceId}` : '/tentatives';
        if (!exerciceId && selectedCompetence) {
          endpoint = `/tentatives/competence/${selectedCompetence}`;
        } else if (!exerciceId && selectedModule) {
          endpoint = `/tentatives/module/${selectedModule}`;
        }

        const response = await api.get(endpoint);
        const responseData = response.data || {};

        if (exerciceId) {
          setTentatives(Array.isArray(responseData.tentatives) ? responseData.tentatives : []);
          setStats(responseData.stats || null);
        } else {
          setTentatives(Array.isArray(responseData) ? responseData : []);
          setStats(null); // Pas de stats dans l'historique global
        }
        console.log('Fetched tentatives:', responseData);
      } catch (error) {
        console.error('Error fetching attempts:', {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data
        });
        if (retries > 0) {
          console.log(`Retrying fetchTentatives (${retries} attempts left)...`);
          setTimeout(() => fetchTentatives(retries - 1, delay * 2), delay);
        } else {
          setError('Impossible de charger l\'historique. Veuillez vérifier votre connexion ou réessayer.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTentatives();
  }, [exerciceId, selectedModule, selectedCompetence]);

  const handleModuleChange = (e) => {
    setSelectedModule(e.target.value);
    setSelectedCompetence('');
    setCurrentPage(1);
  };

  const handleCompetenceChange = (e) => {
    setSelectedCompetence(e.target.value);
    setCurrentPage(1);
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = tentatives.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(tentatives.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  if (loading) return <div className="loading">Chargement...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="historique-container">
      <h1>{exerciceId ? 'Historique de l\'Exercice' : 'Historique Global des Tentatives'}</h1>

      {!exerciceId && (
        <div className="filter-container">
          <div className="filter-group">
            <label htmlFor="module">Matière:</label>
            <select id="module" value={selectedModule} onChange={handleModuleChange}>
              <option value="">Toutes les matières</option>
              {modules.length > 0 ? (
                modules.map((module) => (
                  <option key={module.id} value={module.id}>
                    {module.nom}
                  </option>
                ))
              ) : (
                <option disabled>Aucune matière disponible</option>
              )}
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="competence">Compétence:</label>
            <select id="competence" value={selectedCompetence} onChange={handleCompetenceChange}>
              <option value="">Toutes les compétences</option>
              {competences
                .filter((comp) => !selectedModule || comp.module_id === parseInt(selectedModule))
                .length > 0 ? (
                competences
                  .filter((comp) => !selectedModule || comp.module_id === parseInt(selectedModule))
                  .map((competence) => (
                    <option key={competence.id} value={competence.id}>
                      {competence.nom}
                    </option>
                  ))
              ) : (
                <option disabled>Aucune compétence disponible</option>
              )}
            </select>
          </div>
        </div>
      )}

      {exerciceId && stats && (
        <div className="exercise-stats">
          <h3>Statistiques de l'exercice</h3>
          <p>Nombre total de tentatives: {stats?.total_attempts || 0}</p>
          <p>Meilleur score: {stats?.best_score || 0}%</p>
          <p>Score moyen: {stats?.average_score || 0}%</p>
        </div>
      )}

      {!tentatives || tentatives.length === 0 ? (
        <p className="no-data">Aucune tentative enregistrée</p>
      ) : (
        <>
          <table className="tentatives-table">
            <thead>
              <tr>
                {exerciceId ? (
                  <>
                    <th>Date</th>
                    <th>Score</th>
                    <th>Questions</th>
                    <th>Statut</th>
                  </>
                ) : (
                  <>
                    <th>Exercice</th>
                    <th>Nombre de Tentatives</th>
                    <th>Date</th>
                    <th>Meilleur Score</th>
                    <th>Score Moyen</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {currentItems.map((item, index) => (
                <tr key={exerciceId ? item.id : item.exercice_id}>
                  {exerciceId ? (
                    <>
                      <td>{new Date(item.created_at).toLocaleString('fr-FR')}</td>
                      <td>{(item.score ?? 0).toFixed(0)}%</td>
                      <td>{item.questions_count || 0}</td>
                      <td>
                        <span className={(item.score ?? 0) >= 70 ? 'status-success' : 'status-failure'}>
                          <FontAwesomeIcon
                            icon={(item.score ?? 0) >= 70 ? faCheckCircle : faTimesCircle}
                            className="status-icon"
                          />
                          {(item.score ?? 0) >= 70 ? 'Réussi' : 'Échoué'}
                        </span>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{item.exercice_titre || 'Exercice inconnu'}</td>
                      <td>{item.attempt_count || 0}</td>
                      <td>{new Date(item.created_at).toLocaleString('fr-FR')}</td>
                      <td>{(item.score ?? 0).toFixed(0)}%</td>
                      <td>{(item.average_score ?? 0).toFixed(0)}%</td>
                      <td>
                        <span className={(item.average_score ?? 0) >= 70 ? 'status-success' : 'status-failure'}>
                          <FontAwesomeIcon
                            icon={(item.average_score ?? 0) >= 70 ? faCheckCircle : faTimesCircle}
                            className="status-icon"
                          />
                          {(item.average_score ?? 0) >= 70 ? 'Réussi' : 'Échoué'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="attempts-button"
                            onClick={() => navigate(`/historique/exercice/${item.exercice_id}`)}
                            title="Voir toutes les tentatives"
                            aria-label={`Voir toutes les tentatives pour l'exercice ${item.exercice_titre || 'inconnu'}`}
                          >
                            <FontAwesomeIcon icon={faList} /> Voir Tentatives
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="pagination">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={currentPage === page ? 'active' : ''}
                  aria-label={`Aller à la page ${page}`}
                  aria-current={currentPage === page ? 'page' : undefined}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Historique;