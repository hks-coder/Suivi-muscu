import { useState } from 'react';

function formaterDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function classDeficit(val) {
  if (val === '' || val === undefined || val === null) return '';
  return Number(val) > 0 ? 'badge-positif' : Number(val) < 0 ? 'badge-negatif' : 'badge-neutre';
}

export default function Historique({ jours, onEditer, onSupprimer }) {
  const [confirmer, setConfirmer] = useState(null);

  const joursTriees = [...jours].sort((a, b) => b.date.localeCompare(a.date));

  function handleSupprimer(date) {
    if (confirmer === date) {
      onSupprimer(date);
      setConfirmer(null);
    } else {
      setConfirmer(date);
    }
  }

  if (jours.length === 0) {
    return (
      <div className="historique">
        <h2>Historique</h2>
        <p className="texte-vide">Aucun jour enregistré. Commencez par saisir une journée.</p>
      </div>
    );
  }

  return (
    <div className="historique">
      <h2>Historique ({jours.length} jour{jours.length > 1 ? 's' : ''})</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Poids (kg)</th>
              <th>Sport</th>
              <th>Kcal</th>
              <th>Protéines (g)</th>
              <th>Déficit (kcal)</th>
              <th>Commentaire</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {joursTriees.map((j) => (
              <tr key={j.date}>
                <td><strong>{formaterDate(j.date)}</strong></td>
                <td>{j.poids_kg !== '' ? `${j.poids_kg} kg` : '—'}</td>
                <td className="td-sport">{j.sport || '—'}</td>
                <td>{j.kcal_total !== '' ? `${j.kcal_total} kcal` : '—'}</td>
                <td>{j.proteines_total_g !== '' ? `${j.proteines_total_g} g` : '—'}</td>
                <td>
                  {j.deficit_estime_kcal !== '' ? (
                    <span className={`badge ${classDeficit(j.deficit_estime_kcal)}`}>
                      {Number(j.deficit_estime_kcal) > 0 ? '+' : ''}
                      {j.deficit_estime_kcal} kcal
                    </span>
                  ) : '—'}
                </td>
                <td className="td-commentaire">{j.commentaire || '—'}</td>
                <td className="td-actions">
                  <button
                    className="btn-icone"
                    onClick={() => onEditer(j.date)}
                    title="Modifier"
                  >
                    ✏️
                  </button>
                  <button
                    className={`btn-icone ${confirmer === j.date ? 'btn-confirmer' : ''}`}
                    onClick={() => handleSupprimer(j.date)}
                    title={confirmer === j.date ? 'Confirmer la suppression' : 'Supprimer'}
                  >
                    {confirmer === j.date ? '⚠️ Confirmer' : '🗑️'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
