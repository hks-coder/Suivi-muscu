import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

function formaterDateCourte(dateStr) {
  if (!dateStr) return '';
  const [, month, day] = dateStr.split('-');
  return `${day}/${month}`;
}

function moyenne(arr) {
  const vals = arr.filter((v) => v !== '' && v !== null && v !== undefined && !isNaN(Number(v)));
  if (vals.length === 0) return null;
  return Math.round((vals.reduce((s, v) => s + Number(v), 0) / vals.length) * 10) / 10;
}

export default function Graphiques({ jours }) {
  // Prendre les 7 derniers jours disponibles, triés chronologiquement
  const sortedJours = [...jours]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-7);

  const donnees = sortedJours.map((j) => ({
    date: formaterDateCourte(j.date),
    poids: j.poids_kg !== '' ? Number(j.poids_kg) : null,
    calories: j.kcal_total !== '' ? Number(j.kcal_total) : null,
    deficit: j.deficit_estime_kcal !== '' ? Number(j.deficit_estime_kcal) : null,
    proteines: j.proteines_total_g !== '' ? Number(j.proteines_total_g) : null,
  }));

  // Résumé hebdomadaire
  const moyPoids = moyenne(sortedJours.map((j) => j.poids_kg));
  const moyCalories = moyenne(sortedJours.map((j) => j.kcal_total));
  const moyProteines = moyenne(sortedJours.map((j) => j.proteines_total_g));
  const moyDeficit = moyenne(sortedJours.map((j) => j.deficit_estime_kcal));

  const poidsVals = sortedJours
    .map((j) => j.poids_kg)
    .filter((v) => v !== '' && !isNaN(Number(v)))
    .map(Number);
  const variationPoids =
    poidsVals.length >= 2
      ? Math.round((poidsVals[poidsVals.length - 1] - poidsVals[0]) * 10) / 10
      : null;

  if (jours.length === 0) {
    return (
      <div className="graphiques">
        <h2>Graphiques hebdomadaires</h2>
        <p className="texte-vide">Aucune donnée disponible. Enregistrez des journées pour voir les graphiques.</p>
      </div>
    );
  }

  const tooltipStyle = { backgroundColor: '#1e1e2e', border: '1px solid #444', color: '#e0e0f0' };

  return (
    <div className="graphiques">
      <h2>Graphiques hebdomadaires (7 derniers jours)</h2>

      {/* Résumé */}
      <div className="resume-hebdo">
        <h3>📊 Résumé de la semaine</h3>
        <div className="resume-grille">
          <div className="resume-carte">
            <div className="resume-label">Poids moyen</div>
            <div className="resume-valeur">{moyPoids !== null ? `${moyPoids} kg` : '—'}</div>
          </div>
          <div className="resume-carte">
            <div className="resume-label">Variation poids</div>
            <div className={`resume-valeur ${variationPoids !== null ? (variationPoids <= 0 ? 'texte-vert' : 'texte-rouge') : ''}`}>
              {variationPoids !== null
                ? `${variationPoids > 0 ? '+' : ''}${variationPoids} kg`
                : '—'}
            </div>
          </div>
          <div className="resume-carte">
            <div className="resume-label">Calories moy.</div>
            <div className="resume-valeur">{moyCalories !== null ? `${moyCalories} kcal` : '—'}</div>
          </div>
          <div className="resume-carte">
            <div className="resume-label">Protéines moy.</div>
            <div className="resume-valeur">{moyProteines !== null ? `${moyProteines} g` : '—'}</div>
          </div>
          <div className="resume-carte">
            <div className="resume-label">Déficit moy.</div>
            <div className={`resume-valeur ${moyDeficit !== null ? (moyDeficit >= 0 ? 'texte-vert' : 'texte-rouge') : ''}`}>
              {moyDeficit !== null ? `${moyDeficit > 0 ? '+' : ''}${moyDeficit} kcal` : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Courbe Poids */}
      <div className="graphique-bloc">
        <h3>⚖️ Évolution du poids (kg)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={donnees}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="date" tick={{ fill: '#aaa' }} />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fill: '#aaa' }}
              unit=" kg"
            />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: '#aaa' }} />
            <Line
              type="monotone"
              dataKey="poids"
              name="Poids (kg)"
              stroke="#7c8cf8"
              strokeWidth={2}
              dot={{ r: 4 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Barres Calories */}
      <div className="graphique-bloc">
        <h3>🔥 Calories journalières (kcal)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={donnees}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="date" tick={{ fill: '#aaa' }} />
            <YAxis tick={{ fill: '#aaa' }} unit=" kcal" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: '#aaa' }} />
            <Bar dataKey="calories" name="Calories (kcal)" fill="#f97316" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Courbe Déficit */}
      <div className="graphique-bloc">
        <h3>📉 Déficit estimé (kcal)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={donnees}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="date" tick={{ fill: '#aaa' }} />
            <YAxis tick={{ fill: '#aaa' }} unit=" kcal" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: '#aaa' }} />
            <Line
              type="monotone"
              dataKey="deficit"
              name="Déficit (kcal)"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 4 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Courbe Protéines */}
      <div className="graphique-bloc">
        <h3>🥩 Protéines journalières (g)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={donnees}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="date" tick={{ fill: '#aaa' }} />
            <YAxis tick={{ fill: '#aaa' }} unit=" g" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: '#aaa' }} />
            <Line
              type="monotone"
              dataKey="proteines"
              name="Protéines (g)"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={{ r: 4 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
