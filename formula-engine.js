(function () {
const { materials, concentrations } = window.fragranceData;

const profileKeys = ['freshness', 'sweetness', 'warmth', 'green', 'floral', 'woody', 'intensity', 'longevity', 'complexity'];

function getMaterial(id) {
  return materials.find((item) => item.id === id);
}

function calculateLayerTotals(formula) {
  return ['top', 'heart', 'base'].reduce((acc, layer) => {
    acc[layer] = formula
      .filter((item) => getMaterial(item.id)?.layer === layer)
      .reduce((sum, item) => sum + Number(item.percent || 0), 0);
    return acc;
  }, {});
}

function calculateTotal(formula) {
  return formula.reduce((sum, item) => sum + Number(item.percent || 0), 0);
}

function autoBalance(formula) {
  const total = calculateTotal(formula);
  if (!total) return formula;

  const balanced = formula.map((item) => ({
    ...item,
    percent: Math.max(1, Math.round((Number(item.percent || 0) / total) * 100))
  }));

  const sumExceptLast = balanced.slice(0, -1).reduce((sum, item) => sum + item.percent, 0);
  return balanced.map((item, index) => (
    index === balanced.length - 1 ? { ...item, percent: Math.max(1, 100 - sumExceptLast) } : item
  ));
}

function calculateProfile(formula) {
  const total = calculateTotal(formula) || 1;
  const profile = Object.fromEntries(profileKeys.map((key) => [key, 0]));

  formula.forEach((item) => {
    const material = getMaterial(item.id);
    if (!material) return;
    profileKeys.forEach((key) => {
      profile[key] += ((material[key] || 0) * Number(item.percent || 0)) / total;
    });
  });

  return Object.fromEntries(profileKeys.map((key) => [key, Math.min(100, Math.round(profile[key]))]));
}

function checkFormula(formula, concentrationId) {
  const total = calculateTotal(formula);
  const layerTotals = calculateLayerTotals(formula);
  const concentration = concentrations.find((item) => item.id === concentrationId) || concentrations[1];
  const warnings = [];
  const positives = [];

  if (total !== 100) warnings.push(`Total is ${total}%. Balance it to exactly 100%.`);
  else positives.push('Formula total is balanced at 100%.');

  ['top', 'heart', 'base'].forEach((layer) => {
    const [min, max] = concentration.guidance[layer];
    const value = layerTotals[layer] || 0;
    if (value < min) warnings.push(`${layer.toUpperCase()} is low (${value}%). Suggested range for ${concentration.name}: ${min}-${max}%.`);
    if (value > max) warnings.push(`${layer.toUpperCase()} is high (${value}%). Suggested range for ${concentration.name}: ${min}-${max}%.`);
  });

  const profile = calculateProfile(formula);
  if (profile.longevity >= 60) positives.push('Longevity direction is promising.');
  if (profile.complexity >= 75) warnings.push('Complexity is high. The scent may feel crowded unless refined carefully.');
  if (profile.intensity >= 75) warnings.push('Intensity is high. Consider softening with musk, woods, or powdery material.');
  if (formula.length >= 5) positives.push('The formula has enough material structure for a useful brief.');
  if (warnings.length === 0) positives.push('Direction is clear and ready to generate a brief.');

  return { total, layerTotals, profile, warnings, positives };
}

function generateName(formula) {
  const selectedMaterials = formula.map((item) => getMaterial(item.id)).filter(Boolean);
  const profile = calculateProfile(formula);
  const strongest = Object.entries(profile).sort((a, b) => b[1] - a[1])[0]?.[0] || 'scent';
  const materialName = selectedMaterials[0]?.name?.split(' ')[0] || 'Indische';
  const mood = strongest.charAt(0).toUpperCase() + strongest.slice(1);
  return `${materialName} ${mood} Garden`;
}

function generateBrief(formula, concentrationId = 'edp') {
  const concentration = concentrations.find((item) => item.id === concentrationId) || concentrations[1];
  const check = checkFormula(formula, concentrationId);
  const selected = formula
    .map((item) => ({ ...item, material: getMaterial(item.id) }))
    .filter((item) => item.material);
  const byLayer = (layer) => selected.filter((item) => item.material.layer === layer);
  const profile = check.profile;

  const dominantFamilies = Object.entries(profile)
    .filter(([key]) => ['freshness', 'sweetness', 'warmth', 'green', 'floral', 'woody'].includes(key))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key]) => key.charAt(0).toUpperCase() + key.slice(1));

  return {
    perfumeName: generateName(formula),
    concentration: concentration.label,
    olfactiveFamily: dominantFamilies.join(' | '),
    concept: `A ${dominantFamilies.join(', ').toLowerCase()} composition created at The Hall of Artisans. The formula begins with ${byLayer('top').map((item) => item.material.name).join(', ') || 'a quiet opening'}, grows into ${byLayer('heart').map((item) => item.material.name).join(', ') || 'a soft heart'}, and settles into ${byLayer('base').map((item) => item.material.name).join(', ') || 'a subtle base'}.`,
    notes: {
      top: byLayer('top').map((item) => `${item.material.name} ${item.percent}%`),
      heart: byLayer('heart').map((item) => `${item.material.name} ${item.percent}%`),
      base: byLayer('base').map((item) => `${item.material.name} ${item.percent}%`)
    },
    drydown: [
      { time: '0-15 min', label: 'Opening', text: byLayer('top').length ? `The opening reveals ${byLayer('top').map((item) => item.material.name).join(', ')}.` : 'The opening is soft and restrained.' },
      { time: '30 min-2h', label: 'Early Heart', text: byLayer('heart').length ? `${byLayer('heart')[0].material.name} begins to define the heart.` : 'The heart remains minimal.' },
      { time: '2-6h', label: 'Heart', text: byLayer('heart').length ? 'The heart materials become rounder and more blended.' : 'The formula transitions gently.' },
      { time: '6h+', label: 'Drydown', text: byLayer('base').length ? `The base settles into ${byLayer('base').map((item) => item.material.name).join(', ')}.` : 'The drydown may fade quickly.' }
    ],
    profile,
    internalBrief: `Target: ${concentration.label}. Direction: ${dominantFamilies.join(', ')}. Formula balance: Top ${check.layerTotals.top || 0}%, Heart ${check.layerTotals.heart || 0}%, Base ${check.layerTotals.base || 0}%. This is a bespoke creative brief only. Final formula should be refined and tested by Indische artisans/perfumers before production.`
  };
}


window.formulaEngine = {
  getMaterial,
  calculateLayerTotals,
  calculateTotal,
  autoBalance,
  calculateProfile,
  checkFormula,
  generateName,
  generateBrief
};
})();

