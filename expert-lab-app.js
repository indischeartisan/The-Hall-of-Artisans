(function () {
try {
const { concentrations, families, materials } = window.fragranceData;
const { autoBalance, calculateLayerTotals, calculateTotal, checkFormula, generateBrief, getMaterial } = window.formulaEngine;

let state = {
  concentration: 'edp',
  selectedFamilies: ['Fresh', 'Floral', 'Tea'],
  formula: [
    { id: 'bergamot', percent: 8 },
    { id: 'pear', percent: 7 },
    { id: 'mint', percent: 5 },
    { id: 'rose', percent: 15 },
    { id: 'violet-leaf', percent: 10 },
    { id: 'green-tea', percent: 10 },
    { id: 'white-musk', percent: 25 },
    { id: 'cedarwood', percent: 15 },
    { id: 'vanilla', percent: 5 }
  ]
};

let addTargetLayer = 'top';

const $ = (id) => document.getElementById(id);
const layerDefaultPercent = { top: 5, heart: 10, base: 15 };

function selectedConcentration() {
  return concentrations.find((item) => item.id === state.concentration) || concentrations[1];
}

function renderConcentrations() {
  $('concentrationButtons').innerHTML = concentrations.map((item) => (
    `<button class="choice-button ${state.concentration === item.id ? 'active' : ''}" data-concentration="${item.id}">${item.name}</button>`
  )).join('');

  const selected = selectedConcentration();
  $('concentrationDescription').textContent = selected.description;
  Object.entries(selected.guidance).forEach(([layer, range]) => {
    const target = document.querySelector(`[data-range="${layer}"]`);
    if (target) target.textContent = `${range[0]}-${range[1]}%`;
  });
}

function renderFamilies() {
  $('familyButtons').innerHTML = families.map((family) => (
    `<button class="choice-button ${state.selectedFamilies.includes(family) ? 'active' : ''}" data-family="${family}">${family}</button>`
  )).join('');
}

function materialMatchesQuery(item, query) {
  if (!query) return true;
  const haystack = [item.name, item.category, item.layer, item.description, ...(item.family || [])].join(' ').toLowerCase();
  return haystack.includes(query);
}

function renderMaterialLibrary() {
  const query = $('materialSearch')?.value?.toLowerCase().trim() || '';
  const grouped = materials.reduce((acc, item) => {
    if (!materialMatchesQuery(item, query)) return acc;
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const entries = Object.entries(grouped);
  $('categoryList').innerHTML = entries.length ? entries.map(([category, items], index) => `
    <details class="category" ${index < 2 ? 'open' : ''}>
      <summary>${category}</summary>
      ${items.map((item) => `<button class="material-item panel-button" data-material="${item.id}">
        <span>${item.name}</span>
        <small>${item.layer.toUpperCase()} | ${item.description}</small>
      </button>`).join('')}
    </details>
  `).join('') : '<div class="message warn">No basic materials match this search.</div>';
}

function renderFormula() {
  ['top', 'heart', 'base'].forEach((layer) => {
    const items = state.formula.filter((item) => getMaterial(item.id)?.layer === layer);
    $(`${layer}List`).innerHTML = items.map((item) => {
      const material = getMaterial(item.id);
      return `<div class="selected-material ornate-panel">
        <header>
          <span>${material.name}</span>
          <span>${item.percent}% <button class="remove-btn panel-button" data-remove="${item.id}" aria-label="Remove ${material.name}">x</button></span>
        </header>
        <input type="range" min="1" max="60" value="${item.percent}" data-percent="${item.id}" aria-label="${material.name} percentage" />
      </div>`;
    }).join('');
  });

  const totals = calculateLayerTotals(state.formula);
  const total = calculateTotal(state.formula);
  $('topTotal').textContent = `${totals.top || 0}%`;
  $('heartTotal').textContent = `${totals.heart || 0}%`;
  $('baseTotal').textContent = `${totals.base || 0}%`;
  $('totalPercent').textContent = `${total}%`;
  renderAnalysis();
}

function renderAnalysis() {
  const result = checkFormula(state.formula, state.concentration);
  const labels = ['freshness', 'sweetness', 'warmth', 'green', 'floral', 'woody', 'intensity', 'longevity', 'complexity'];
  $('profileBars').innerHTML = labels.map((key) => `
    <div class="bar">
      <div class="bar-label"><span>${key}</span><span>${result.profile[key]}%</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${result.profile[key]}%"></div></div>
    </div>
  `).join('');
}

function renderMessages() {
  const result = checkFormula(state.formula, state.concentration);
  $('formulaMessages').innerHTML = [
    ...result.positives.map((text) => `<div class="message good">OK - ${text}</div>`),
    ...result.warnings.map((text) => `<div class="message warn">Check - ${text}</div>`)
  ].join('');
}

function renderDialog() {
  const valid = materials.filter((item) => item.layer === addTargetLayer && !state.formula.some((entry) => entry.id === item.id));
  $('dialogMaterials').innerHTML = valid.length ? valid.map((item) => (
    `<button class="panel-button" value="${item.id}" data-dialog-material="${item.id}">${item.name}<br><small>${item.category} | ${item.description}</small></button>`
  )).join('') : '<div class="message warn">All materials in this layer are already in the formula.</div>';
}

function renderBrief() {
  const brief = generateBrief(state.formula, state.concentration);
  $('drydownTimeline').innerHTML = brief.drydown.map((item) => (
    `<div class="timeline-card ornate-panel"><strong>${item.time}</strong><h3>${item.label}</h3><p>${item.text}</p></div>`
  )).join('');

  $('briefOutput').innerHTML = `
    <h3>${brief.perfumeName}</h3>
    <p><strong>${brief.olfactiveFamily}</strong> | ${brief.concentration}</p>
    <p>${brief.concept}</p>
    <hr>
    <p><strong>Top Notes:</strong> ${brief.notes.top.join(', ') || '-'}</p>
    <p><strong>Heart Notes:</strong> ${brief.notes.heart.join(', ') || '-'}</p>
    <p><strong>Base Notes:</strong> ${brief.notes.base.join(', ') || '-'}</p>
    <hr>
    <p><strong>Internal Perfumer Brief:</strong><br>${brief.internalBrief}</p>
  `;
}

function addMaterialToFormula(materialId) {
  if (state.formula.some((item) => item.id === materialId)) {
    $('formulaMessages').innerHTML = '<div class="message warn">This material is already in the formula.</div>';
    return;
  }

  const material = getMaterial(materialId);
  if (!material) return;
  state.formula.push({ id: materialId, percent: layerDefaultPercent[material.layer] || 10 });
  renderFormula();
}

function updateAll() {
  renderConcentrations();
  renderFamilies();
  renderMaterialLibrary();
  renderFormula();
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target) return;

  const concentration = target.dataset.concentration;
  if (concentration) {
    state.concentration = concentration;
    updateAll();
  }

  const family = target.dataset.family;
  if (family) {
    state.selectedFamilies = state.selectedFamilies.includes(family)
      ? state.selectedFamilies.filter((item) => item !== family)
      : [...state.selectedFamilies, family].slice(-3);
    renderFamilies();
  }

  const materialId = target.dataset.material;
  if (materialId) addMaterialToFormula(materialId);

  const removeId = target.dataset.remove;
  if (removeId) {
    state.formula = state.formula.filter((item) => item.id !== removeId);
    renderFormula();
  }

  const addLayer = target.dataset.add;
  if (addLayer) {
    addTargetLayer = addLayer;
    renderDialog();
    $('materialDialog').showModal();
  }

  const dialogMaterial = target.dataset.dialogMaterial;
  if (dialogMaterial) {
    event.preventDefault();
    addMaterialToFormula(dialogMaterial);
    $('materialDialog').close();
  }
});

document.addEventListener('input', (event) => {
  const percentId = event.target.dataset.percent;
  if (percentId) {
    state.formula = state.formula.map((item) => (
      item.id === percentId ? { ...item, percent: Number(event.target.value) } : item
    ));
    renderFormula();
  }

  if (event.target.id === 'materialSearch') renderMaterialLibrary();
});

$('autoBalance').addEventListener('click', () => {
  state.formula = autoBalance(state.formula);
  renderFormula();
});

$('clearFormula').addEventListener('click', () => {
  state.formula = [];
  renderFormula();
  renderMessages();
});

$('checkFormula').addEventListener('click', renderMessages);

$('generateBrief').addEventListener('click', () => {
  renderMessages();
  renderBrief();
});

$('saveDraft').addEventListener('click', () => {
  $('formulaMessages').innerHTML = '<div class="message warn">Save Draft will require login or Perfumer ID in the next version.</div>';
});

$('refineFormula').addEventListener('click', () => {
  window.scrollTo({ top: document.querySelector('.formula-builder').offsetTop - 96, behavior: 'smooth' });
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || link.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.body.classList.add("page-leaving");
    window.setTimeout(() => {
      window.location.href = link.href;
    }, reduceMotion ? 0 : 260);
  });
});

updateAll();
renderMessages();
renderBrief();
} catch (error) {
  const target = document.getElementById('formulaMessages') || document.body;
  target.innerHTML = '<div class="message warn">Expert Lab data could not load: ' + error.message + '</div>';
  console.error(error);
}
})();

