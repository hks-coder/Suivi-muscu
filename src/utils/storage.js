const STORAGE_KEY = 'suivi_muscu_jours';
const SETTINGS_KEY = 'suivi_muscu_settings';

export function chargerJours() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function sauvegarderJours(jours) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jours));
}

export function chargerParametres() {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : { tdee: 2500 };
  } catch {
    return { tdee: 2500 };
  }
}

export function sauvegarderParametres(params) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(params));
}

export function creerJourVide(date) {
  return {
    date: date || new Date().toISOString().split('T')[0],
    poids_kg: '',
    repas: {
      matin: '',
      dejeuner: '',
      diner: '',
      collations: '',
    },
    sport: '',
    exercices: [],
    kcal_total: '',
    proteines_total_g: '',
    deficit_estime_kcal: '',
    commentaire: '',
  };
}

export function creerExerciceVide() {
  return {
    id: Date.now() + Math.random(),
    nom_exercice: '',
    details_series: '',
    groupe_musculaire: '',
    feedback: '',
  };
}
