const connectForm = document.getElementById('connect-form');
const selectionError = document.getElementById('selection-error');

const demoForm = document.querySelector('form[data-pdv-form]');
if (demoForm) {
  const result = demoForm.querySelector('output');
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    result.hidden = false;
  });
  demoForm.addEventListener('input', () => {
    result.hidden = true;
  });
}

if (connectForm && selectionError) {
  connectForm.addEventListener('submit', (event) => {
    if (!connectForm.querySelector('input[name="scope"]:checked')) {
      event.preventDefault();
      selectionError.textContent = 'Выберите хотя бы одно поле для запроса.';
      selectionError.classList.remove('hidden');
    }
  });
  connectForm.addEventListener('change', () => {
    selectionError.classList.add('hidden');
    selectionError.textContent = '';
  });
}

function formatIsoDates() {
  document.querySelectorAll('.js-format-date').forEach((el) => {
    const iso = el.getAttribute('data-iso');
    if (!iso) return;
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return;
    el.textContent = date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', formatIsoDates);
} else {
  formatIsoDates();
}

const storageKey = 'delivery:choice';
const summary = document.getElementById('choice');
if (summary) {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      summary.querySelector('strong').textContent = saved;
      summary.hidden = false;
    }
  } catch { /* Storage is optional in private browsing. */ }
}

const parcel = document.getElementById('parcel');
const speed = document.getElementById('speed');
const total = document.getElementById('total');
if (parcel && speed) {
  function calculate() {
    total.value = Number(parcel.value) + Number(speed.value) + ' ₽';
  }
  parcel.addEventListener('change', calculate);
  speed.addEventListener('change', calculate);
  calculate();
}

for (const link of document.querySelectorAll('[data-choice]')) {
  link.addEventListener('click', () => {
    const choice = [parcel.selectedOptions[0].text, speed.selectedOptions[0].text, total.value].join(' · ');
    try {
      sessionStorage.setItem(storageKey, choice);
    } catch { /* Allow navigation when storage is disabled. */ }
  });
}
