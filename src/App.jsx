import { useState, useCallback } from 'react';
import FormulaireJour from './components/FormulaireJour';
import Historique from './components/Historique';
import Graphiques from './components/Graphiques';
import Parametres from './components/Parametres';
import {
  chargerJours,
  sauvegarderJours,
  chargerParametres,
  sauvegarderParametres,
  creerJourVide,
} from './utils/storage';

const ONGLETS = [
  { id: 'saisie', label: '📋 Saisie du jour' },
  { id: 'historique', label: '📅 Historique' },
  { id: 'graphiques', label: '📈 Graphiques' },
  { id: 'parametres', label: '⚙️ Paramètres' },
];

function dateAujourdhui() {
  return new Date().toISOString().split('T')[0];
}

function initialiserJourEnCours(jours) {
  const date = dateAujourdhui();
  const existant = jours.find((j) => j.date === date);
  return existant ? { ...existant } : creerJourVide(date);
}

export default function App() {
  const [onglet, setOnglet] = useState('saisie');
  const [jours, setJours] = useState(() => chargerJours());
  const [parametres, setParametres] = useState(() => chargerParametres());
  const [jourEnCours, setJourEnCours] = useState(() =>
    initialiserJourEnCours(chargerJours())
  );
  const [notification, setNotification] = useState(null);

  function afficherNotification(msg, type = 'succes') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }

  function handleSauvegarderJour() {
    if (!jourEnCours) return;

    const dateJour = jourEnCours.date;
    if (!dateJour) {
      afficherNotification('Veuillez saisir une date.', 'erreur');
      return;
    }

    const kcal = Number(jourEnCours.kcal_total);
    const jourAEnregistrer = {
      ...jourEnCours,
      deficit_estime_kcal:
        jourEnCours.kcal_total !== '' && !isNaN(kcal)
          ? parametres.tdee - kcal
          : jourEnCours.deficit_estime_kcal,
    };

    const autresJours = jours.filter((j) => j.date !== dateJour);
    const nouveauxJours = [...autresJours, jourAEnregistrer].sort((a, b) =>
      a.date.localeCompare(b.date)
    );

    setJours(nouveauxJours);
    sauvegarderJours(nouveauxJours);
    afficherNotification(`Journée du ${formaterDate(dateJour)} enregistrée avec succès !`);
  }

  function handleEditerJour(date) {
    const jour = jours.find((j) => j.date === date);
    if (jour) {
      setJourEnCours({ ...jour });
      setOnglet('saisie');
    }
  }

  function handleSupprimerJour(date) {
    const nouveauxJours = jours.filter((j) => j.date !== date);
    setJours(nouveauxJours);
    sauvegarderJours(nouveauxJours);
    afficherNotification('Journée supprimée.', 'info');
    if (jourEnCours?.date === date) {
      setJourEnCours(creerJourVide(dateAujourdhui()));
    }
  }

  const handleSauvegarderParametres = useCallback(
    (tdee) => {
      const nouveauxParams = { ...parametres, tdee };
      setParametres(nouveauxParams);
      sauvegarderParametres(nouveauxParams);
      setJourEnCours((prev) => {
        if (prev && prev.kcal_total !== '' && !isNaN(Number(prev.kcal_total))) {
          return { ...prev, deficit_estime_kcal: tdee - Number(prev.kcal_total) };
        }
        return prev;
      });
    },
    [parametres]
  );

  function handleNouveauJour() {
    setJourEnCours(creerJourVide(dateAujourdhui()));
    setOnglet('saisie');
  }

  function formaterDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-contenu">
          <h1>💪 Suivi Muscu</h1>
          <p className="header-sous-titre">Suivi quotidien de l&apos;entraînement et du déficit calorique</p>
        </div>
        <button className="btn-nouveau-jour" onClick={handleNouveauJour}>
          + Nouveau jour
        </button>
      </header>

      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.msg}
        </div>
      )}

      <nav className="navigation">
        {ONGLETS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-btn ${onglet === tab.id ? 'actif' : ''}`}
            onClick={() => setOnglet(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="contenu-principal">
        {onglet === 'saisie' && jourEnCours && (
          <FormulaireJour
            jour={jourEnCours}
            tdee={parametres.tdee}
            onChange={setJourEnCours}
            onSauvegarder={handleSauvegarderJour}
          />
        )}
        {onglet === 'historique' && (
          <Historique
            jours={jours}
            onEditer={handleEditerJour}
            onSupprimer={handleSupprimerJour}
          />
        )}
        {onglet === 'graphiques' && <Graphiques jours={jours} />}
        {onglet === 'parametres' && (
          <Parametres
            tdee={parametres.tdee}
            onSauvegarder={handleSauvegarderParametres}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Suivi Muscu — Données stockées localement dans votre navigateur</p>
      </footer>
    </div>
  );
}
