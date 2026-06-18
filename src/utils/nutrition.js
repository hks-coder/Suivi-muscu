/**
 * Estimation heuristique locale des calories et protéines
 * à partir du texte libre des repas (sans backend).
 *
 * AVERTISSEMENT : Ces estimations sont indicatives et approximatives.
 * Les portions sont estimées par défaut si non précisées.
 */

const ALIMENTS = [
  // Céréales / Féculents
  { mots: ['avoine', 'flocon'], kcal: 110, prot: 4, unite: 'portion 40g' },
  { mots: ['riz'], kcal: 130, prot: 3, unite: 'portion 100g cuit' },
  { mots: ['pâte', 'pasta', 'spaghetti', 'tagliatelle', 'macaroni'], kcal: 200, prot: 7, unite: 'portion 80g sec' },
  { mots: ['pain', 'baguette', 'tartine'], kcal: 130, prot: 4, unite: 'portion 50g' },
  { mots: ['galette', 'blé'], kcal: 150, prot: 4, unite: 'portion' },
  { mots: ['pomme de terre', 'pommes de terre', 'patate'], kcal: 150, prot: 3, unite: 'portion 200g' },
  { mots: ['quinoa'], kcal: 120, prot: 4, unite: 'portion 100g cuit' },

  // Légumineuses
  { mots: ['lentille'], kcal: 120, prot: 9, unite: 'portion 100g cuit' },
  { mots: ['pois chiche', 'pois-chiche', 'chickpea'], kcal: 140, prot: 7, unite: 'portion 100g cuit' },
  { mots: ['haricot rouge', 'haricot blanc', 'haricot'], kcal: 130, prot: 8, unite: 'portion 100g cuit' },

  // Protéines animales
  { mots: ['poulet', 'blanc de poulet', 'chicken'], kcal: 165, prot: 31, unite: 'portion 100g' },
  { mots: ['oeuf', 'œuf', 'omelette'], kcal: 70, prot: 6, unite: 'par œuf' },
  { mots: ['thon', 'saumon', 'truite', 'cabillaud', 'poisson'], kcal: 150, prot: 25, unite: 'portion 100g' },
  { mots: ['steak', 'boeuf', 'bœuf', 'viande hachée', 'haché'], kcal: 200, prot: 26, unite: 'portion 100g' },
  { mots: ['jambon'], kcal: 110, prot: 18, unite: 'portion 60g' },
  { mots: ['dinde'], kcal: 135, prot: 30, unite: 'portion 100g' },

  // Produits laitiers
  { mots: ['skyr'], kcal: 90, prot: 15, unite: 'portion 150g' },
  { mots: ['yogourt', 'yaourt', 'yoghurt'], kcal: 80, prot: 8, unite: 'portion 125g' },
  { mots: ['fromage blanc'], kcal: 80, prot: 10, unite: 'portion 100g' },
  { mots: ['fromage', 'emmental', 'gruyère', 'mozzarella'], kcal: 110, prot: 7, unite: 'portion 30g' },
  { mots: ['lait'], kcal: 60, prot: 3, unite: 'verre 200ml' },

  // Suppléments
  { mots: ['whey', 'protéine en poudre', 'shake'], kcal: 120, prot: 24, unite: 'dose 30g' },
  { mots: ['barre protéin', 'barre de protéin', 'protein bar'], kcal: 200, prot: 20, unite: 'barre' },
  { mots: ['créatine'], kcal: 0, prot: 0, unite: 'dose 5g' },
  { mots: ['caséine'], kcal: 110, prot: 23, unite: 'dose 30g' },

  // Fruits
  { mots: ['banane'], kcal: 90, prot: 1, unite: 'banane moyenne' },
  { mots: ['pomme'], kcal: 70, prot: 0, unite: 'pomme moyenne' },
  { mots: ['orange'], kcal: 60, prot: 1, unite: 'orange' },
  { mots: ['pastèque', 'pasteque'], kcal: 50, prot: 1, unite: 'part 200g' },
  { mots: ['melon'], kcal: 50, prot: 1, unite: 'part 200g' },
  { mots: ['raisin'], kcal: 70, prot: 1, unite: 'portion 100g' },
  { mots: ['fraise', 'framboise', 'myrtille', 'baie'], kcal: 40, prot: 1, unite: 'portion 100g' },

  // Légumes
  { mots: ['avocat', 'avocado'], kcal: 160, prot: 2, unite: '½ avocat' },
  { mots: ['salade', 'laitue', 'épinard', 'roquette'], kcal: 20, prot: 2, unite: 'portion 100g' },
  { mots: ['tomate'], kcal: 20, prot: 1, unite: 'tomate' },
  { mots: ['brocoli', 'chou-fleur', 'courgette', 'légume'], kcal: 35, prot: 3, unite: 'portion 150g' },
  { mots: ['carotte'], kcal: 40, prot: 1, unite: 'carotte' },
  { mots: ['concombre'], kcal: 15, prot: 1, unite: 'portion 100g' },

  // Graisses / Divers
  { mots: ['amande', 'noix', 'noisette', 'cacahuète'], kcal: 180, prot: 5, unite: 'portion 30g' },
  { mots: ['huile', 'olive'], kcal: 90, prot: 0, unite: 'cuillère à soupe' },
  { mots: ['beurre', 'margarine'], kcal: 75, prot: 0, unite: 'portion 10g' },
  { mots: ['taboulé'], kcal: 180, prot: 5, unite: 'portion 150g' },
  { mots: ['sandwich'], kcal: 350, prot: 18, unite: 'sandwich' },
  { mots: ['pizza'], kcal: 250, prot: 11, unite: 'part' },
  { mots: ['glace', 'ice cream'], kcal: 200, prot: 3, unite: 'portion' },
  { mots: ['chocolat'], kcal: 150, prot: 2, unite: 'portion 30g' },
  { mots: ['miel'], kcal: 60, prot: 0, unite: 'cuillère à soupe' },
];

/**
 * Détecte un multiplicateur approximatif depuis le texte.
 * Ex: "3 œufs" -> 3, "2 oeufs" -> 2, "½ avocat" -> 0.5
 */
function detecterQuantite(texte, motsCles) {
  const texteLower = texte.toLowerCase();
  for (const mot of motsCles) {
    const idx = texteLower.indexOf(mot);
    if (idx !== -1) {
      // Cherche un nombre juste avant
      const avant = texteLower.substring(Math.max(0, idx - 10), idx).trim();
      const matchNombre = avant.match(/(\d+(?:[.,]\d+)?)\s*$/);
      if (matchNombre) {
        const n = parseFloat(matchNombre[1].replace(',', '.'));
        if (!isNaN(n) && n > 0 && n < 20) return n;
      }
      // Cherche fraction
      if (avant.includes('½') || avant.includes('1/2')) return 0.5;
      if (avant.includes('¼') || avant.includes('1/4')) return 0.25;
    }
  }
  return 1;
}

/**
 * Estime kcal et protéines à partir du texte de tous les repas combinés.
 * @param {Object} repas - { matin, dejeuner, diner, collations }
 * @returns {{ kcal: number, proteines: number }}
 */
export function estimerNutrition(repas) {
  const texteComplet = [
    repas.matin || '',
    repas.dejeuner || '',
    repas.diner || '',
    repas.collations || '',
  ]
    .join(' ')
    .toLowerCase();

  if (!texteComplet.trim()) return { kcal: 0, proteines: 0 };

  let kcalTotal = 0;
  let protTotal = 0;

  for (const aliment of ALIMENTS) {
    for (const mot of aliment.mots) {
      if (texteComplet.includes(mot.toLowerCase())) {
        const qte = detecterQuantite(texteComplet, aliment.mots);
        kcalTotal += aliment.kcal * qte;
        protTotal += aliment.prot * qte;
        break; // ne compter cet aliment qu'une seule fois
      }
    }
  }

  return {
    kcal: Math.round(kcalTotal),
    proteines: Math.round(protTotal),
  };
}
