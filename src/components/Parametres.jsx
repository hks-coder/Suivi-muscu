import { useState } from 'react';

export default function Parametres({ tdee, onSauvegarder }) {
  const [valeur, setValeur] = useState(String(tdee));
  const [sauvegarde, setSauvegarde] = useState(false);
  const [erreur, setErreur] = useState('');

  function handleSauvegarder() {
    const n = Number(valeur);
    if (!valeur || isNaN(n) || n < 500 || n > 10000) {
      setErreur('Veuillez entrer une valeur entre 500 et 10 000 kcal.');
      return;
    }
    setErreur('');
    onSauvegarder(n);
    setSauvegarde(true);
    setTimeout(() => setSauvegarde(false), 2500);
  }

  return (
    <div className="parametres">
      <h2>⚙️ Paramètres</h2>

      <div className="section">
        <h3>Dépense Énergétique Totale Journalière (TDEE)</h3>
        <p className="description-param">
          Le TDEE est la quantité de calories que vous brûlez par jour en tenant compte de votre
          activité physique. Le déficit estimé est calculé automatiquement comme :
        </p>
        <div className="formule-bloc">
          Déficit = TDEE − Calories consommées
        </div>
        <p className="description-param">
          Valeur par défaut : <strong>2 500 kcal</strong>. Ajustez selon votre morphologie et
          activité.
        </p>

        <div className="champ champ-param">
          <label>TDEE (kcal / jour)</label>
          <input
            type="number"
            min="500"
            max="10000"
            step="50"
            value={valeur}
            onChange={(e) => {
              setValeur(e.target.value);
              setSauvegarde(false);
            }}
          />
        </div>

        {erreur && <div className="erreur-message">{erreur}</div>}

        <button className="btn-principal" onClick={handleSauvegarder}>
          💾 Enregistrer les paramètres
        </button>

        {sauvegarde && (
          <div className="message-succes">
            ✅ TDEE mis à jour : <strong>{Number(valeur).toLocaleString('fr-FR')} kcal / jour</strong>
          </div>
        )}
      </div>

      <div className="section">
        <h3>ℹ️ À propos de l'estimation nutritionnelle</h3>
        <div className="avertissement">
          ⚠️ L'estimation des calories et protéines est basée sur une <strong>heuristique locale</strong>{' '}
          (reconnaissance de mots-clés). Elle est <strong>indicative et approximative</strong>.
        </div>
        <ul className="liste-info">
          <li>Les portions sont supposées standard si elles ne sont pas précisées.</li>
          <li>Les aliments composés (plats cuisinés, sauces, assaisonnements) ne sont pas pris en compte avec précision.</li>
          <li>Pour un suivi précis, utilisez une application de nutrition dédiée et corrigez manuellement les valeurs.</li>
          <li>Aliments reconnus : avoine, riz, pâtes, poulet, œufs, lentilles, banane, skyr, whey, avocat, lait, fromage, etc.</li>
        </ul>
      </div>
    </div>
  );
}
