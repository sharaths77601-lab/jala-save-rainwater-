const $ = (id) => document.getElementById(id);
const rainForm = $('rainForm');
const annualResult = $('annualResult');
const monthlyResult = $('monthlyResult');
const tankResult = $('tankResult');
const perPersonResult = $('perPersonResult');
const feasibilityBadge = $('feasibilityBadge');
const resultAdvice = $('resultAdvice');
const resultBar = $('resultBar');
const waterScore = $('waterScore');

function numberFormat(value) { return Math.round(value).toLocaleString('en-IN'); }
function calculate() {
  const roof = Math.max(0, Number($('roofArea').value));
  const rainfall = Math.max(0, Number($('rainfall').value));
  const coefficient = Number($('roofType').value);
  const people = Math.max(1, Number($('people').value));
  const annual = roof * rainfall * coefficient;
  const monthly = annual / 12;
  const perPerson = annual / 365 / people;
  const tankLow = Math.max(500, Math.round(monthly / 1000) * 1000);
  const tankHigh = Math.max(tankLow + 1000, Math.round(monthly * 1.5 / 1000) * 1000);

  annualResult.innerHTML = `${numberFormat(annual)} <small>litres</small>`;
  monthlyResult.textContent = `${numberFormat(monthly)} L`;
  tankResult.textContent = `${numberFormat(tankLow)}–${numberFormat(tankHigh)} L`;
  perPersonResult.textContent = `${perPerson.toFixed(1)} L`;
  waterScore.textContent = `${numberFormat(annual)} L / year`;
  resultBar.style.width = `${Math.min(100, Math.max(5, annual / 1000))}%`;

  let rating, advice, color;
  if (annual >= 50000) {
    rating = 'Strong potential'; color = '#d3f2e3';
    advice = 'Your roof has strong estimated collection potential. Explore a storage system and/or a professionally assessed recharge solution.';
  } else if (annual >= 20000) {
    rating = 'Good potential'; color = '#d3f2e3';
    advice = 'A rooftop harvesting system could be useful. Review storage capacity, intended uses, and seasonal rainfall before choosing equipment.';
  } else if (annual >= 5000) {
    rating = 'Moderate potential'; color = '#f5edcf';
    advice = 'A small storage tank or rain barrel may be a practical starting point. Consider combining collection with water-saving habits.';
  } else {
    rating = 'Limited potential'; color = '#f6e1d6';
    advice = 'Collection may be limited by roof size or rainfall. A small barrel, garden use, or runoff-management improvement may still help.';
  }
  feasibilityBadge.textContent = rating;
  feasibilityBadge.style.background = color;
  resultAdvice.textContent = advice;
}
rainForm.addEventListener('submit', (event) => { event.preventDefault(); calculate(); });
['roofArea','rainfall','roofType','people'].forEach(id => $(id).addEventListener('input', calculate));
$('printResult').addEventListener('click', () => window.print());
calculate();

const menuToggle = $('menuToggle');
const mainNav = $('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
}));
$('year').textContent = new Date().getFullYear();

$('feedbackForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = $('feedbackName').value.trim();
  const message = $('feedbackMessage').value.trim();
  if (!message) return;
  $('feedbackStatus').textContent = `Thank you${name ? `, ${name}` : ''}! Your feedback has been recorded in this demo interface. Connect a backend or form service to receive real submissions.`;
  $('feedbackForm').reset();
});
