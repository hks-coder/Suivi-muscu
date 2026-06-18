import { useState } from 'react';
import { creerExerciceVide } from '../utils/storage';
import { estimerNutrition } from '../utils/nutrition';

const GROUPES_MUSCULAIRES = [
  'Pectoraux',
  'Grand dorsal',
  'Épaules',
  'Biceps',
  'Triceps',
  'Abdominaux',
  'Quadriceps',
  'Ischios-jambiers',
  'Fessiers',
  'Mollets',
  'Dos (général)',
  'Trapèzes',
  'Avant-bras',
  'Autre',
];

export default function FormulaireJour({ jour, tdee, onChange, onSauvegarder }) {
  const [estimationAffichee, setEstimationAffichee] = useState(false);

  function handleChamp(champ, valeur) {
    if (champ === 'kcal_total') {
      const kcal = Number(valeur);
      const deficit = valeur !== '' && !isNaN(kcal) ? tdee - kcal : '';
      onChange({ ...jour, kcal_total: valeur, deficit_estime_kcal: deficit });
    } else {
      onChange({ ...jour, [champ]: valeur });
    }
  }

  function handleRepas(type, valeur) {
    onChange({ ...jour, repas: { ...jour.repas, [type]: valeur } });
  }

  function handleEstimer() {
    const estimation = estimerNutrition(jour.repas);
    onChange({
      ...jour,
      kcal_total: estimation.kcal,
      proteines_total_g: estimation.proteines,
      deficit_estime_kcal: tdee - estimation.kcal,
    });
    setEstimationAffichee(true);
  }

  function handleExercice(index, champ, valeur) {
    const nouveauxExercices = jour.exercices.map((ex, i) =>
      i === index ? { ...ex, [champ]: valeur } : ex
    );
    onChange({ ...jour, exercices: nouveauxExercices });
  }

  function ajouterExercice() {
    onChange({ ...jour, exercices: [...jour.exercices, creerExerciceVide()] });
  }

  function supprimerExercice(index) {
    onChange({ ...jour, exercices: jour.exercices.filter((_, i) => i !== index) });
  }

  const deficitNum = Number(jour.deficit_estime_kcal);
  const deficitStyle =
    jour.deficit_estime_kcal === ''
      ? ''
      : deficitNum > 0
      ? 'deficit-positif'
      : deficitNum < 0
      ? 'deficit-negatif'
      : 'deficit-neutre';

  return (
    <div className="formulaire-jour">
      <h2>Saisie du jour</h2>

      {/* Date et poids */}
      <div className="section">
        <div className="champs-ligne">
          <div className="champ">
            <label>Date</label>
            <input
              type="date"
              value={jour.date}
              onChange={(e) => handleChamp('date', e.target.value)}
            />
          </div>
          <div className="champ">
            <label>Poids (kg)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              placeholder="Ex : 90,5"
              value={jour.poids_kg}
              onChange={(e) => handleChamp('poids_kg', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Repas */}
      <div className="section">
        <h3>🍽️ Repas</h3>
        <div className="avertissement">
          ⚠️ L'estimation calorique est indicative et approximative. Corrigez manuellement si besoin.
        </div>
        {[
          { key: 'matin', label: 'Matin' },
          { key: 'dejeuner', label: 'Déjeuner' },
          { key: 'diner', label: 'Dîner' },
          { key: 'collations', label: 'Collations / Autres' },
        ].map(({ key, label }) => (
          <div className="champ" key={key}>
            <label>{label}</label>
            <textarea
              rows={2}
              placeholder={`Ex : 3 œufs + 50g avoine + skyr`}
              value={jour.repas[key]}
              onChange={(e) => handleRepas(key, e.target.value)}
            />
          </div>
        ))}

        <button className="btn-secondaire" onClick={handleEstimer}>
          🔍 Estimer calories et protéines
        </button>

        {estimationAffichee && (
          <div className="info-estimation">
            Estimation calculée à partir des mots-clés des repas. Valeurs modifiables ci-dessous.
          </div>
        )}

        <div className="champs-ligne">
          <div className="champ">
            <label>Calories totales (kcal)</label>
            <input
              type="number"
              min="0"
              placeholder="Ex : 2100"
              value={jour.kcal_total}
              onChange={(e) => handleChamp('kcal_total', e.target.value)}
            />
          </div>
          <div className="champ">
            <label>Protéines totales (g)</label>
            <input
              type="number"
              min="0"
              placeholder="Ex : 135"
              value={jour.proteines_total_g}
              onChange={(e) => handleChamp('proteines_total_g', e.target.value)}
            />
          </div>
          <div className={`champ deficit-champ ${deficitStyle}`}>
            <label>Déficit estimé (kcal)</label>
            <div className="deficit-valeur">
              {jour.deficit_estime_kcal !== ''
                ? `${deficitNum > 0 ? '+' : ''}${deficitNum} kcal`
                : '—'}
            </div>
            <div className="deficit-sous-label">
              TDEE : {tdee} kcal
            </div>
          </div>
        </div>
      </div>

      {/* Sport */}
      <div className="section">
        <h3>🏋️ Sport du jour</h3>
        <div className="champ">
          <label>Description générale</label>
          <input
            type="text"
            placeholder="Ex : 1h full body + whey"
            value={jour.sport}
            onChange={(e) => handleChamp('sport', e.target.value)}
          />
        </div>
      </div>

      {/* Exercices */}
      <div className="section">
        <h3>💪 Exercices détaillés</h3>
        {jour.exercices.length === 0 && (
          <p className="texte-vide">Aucun exercice ajouté.</p>
        )}
        {jour.exercices.map((ex, i) => (
          <div className="carte-exercice" key={ex.id || i}>
            <div className="carte-exercice-header">
              <span>Exercice {i + 1}</span>
              <button
                className="btn-supprimer"
                onClick={() => supprimerExercice(i)}
                title="Supprimer"
              >
                ✕
              </button>
            </div>
            <div className="champs-ligne">
              <div className="champ">
                <label>Nom de l'exercice</label>
                <input
                  type="text"
                  placeholder="Ex : Pec Fly"
                  value={ex.nom_exercice}
                  onChange={(e) => handleExercice(i, 'nom_exercice', e.target.value)}
                />
              </div>
              <div className="champ">
                <label>Groupe musculaire</label>
                <select
                  value={ex.groupe_musculaire}
                  onChange={(e) => handleExercice(i, 'groupe_musculaire', e.target.value)}
                >
                  <option value="">— Sélectionner —</option>
                  {GROUPES_MUSCULAIRES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="champ">
              <label>Détails des séries</label>
              <input
                type="text"
                placeholder="Ex : 52 kg x 10, puis 59 kg x 10 / 10"
                value={ex.details_series}
                onChange={(e) => handleExercice(i, 'details_series', e.target.value)}
              />
            </div>
            <div className="champ">
              <label>Retour / Feedback</label>
              <input
                type="text"
                placeholder="Ex : ✅ Bonne progression. Charge cohérente."
                value={ex.feedback}
                onChange={(e) => handleExercice(i, 'feedback', e.target.value)}
              />
            </div>
          </div>
        ))}
        <button className="btn-secondaire" onClick={ajouterExercice}>
          + Ajouter un exercice
        </button>
      </div>

      {/* Commentaire */}
      <div className="section">
        <h3>📝 Commentaire global</h3>
        <div className="champ">
          <textarea
            rows={3}
            placeholder="Ex : Très bon, petit-déj léger. Bon déficit ce jour."
            value={jour.commentaire}
            onChange={(e) => handleChamp('commentaire', e.target.value)}
          />
        </div>
      </div>

      <button className="btn-principal" onClick={onSauvegarder}>
        💾 Enregistrer ce jour
      </button>
    </div>
  );
}
