// === Год в футере ===
document.getElementById('year').textContent = new Date().getFullYear();

// === Мобильное меню ===
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => nav.classList.remove('open'))
);

// === Калькулятор ===
const calcCar = document.getElementById('calc-car');
const calcService = document.getElementById('calc-service');
const calcTotal = document.getElementById('calc-total');

function updateCalc() {
  const base = parseFloat(calcService.value);
  const k = parseFloat(calcCar.value);
  const total = Math.round((base * k) / 50) * 50;
  calcTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
}
calcCar.addEventListener('change', updateCalc);
calcService.addEventListener('change', updateCalc);
updateCalc();

// === Слайдер отзывов ===
const track = document.getElementById('track');
const slides = Array.from(track.children);
const dotsBox = document.getElementById('dots');
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.addEventListener('click', () => goTo(i));
  dotsBox.appendChild(dot);
});
const dots = Array.from(dotsBox.children);

function goTo(i) {
  current = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
}
document.getElementById('prev').addEventListener('click', () => goTo(current - 1));
document.getElementById('next').addEventListener('click', () => goTo(current + 1));
goTo(0);

// Автопрокрутка
setInterval(() => goTo(current + 1), 6000);

// === Форма записи ===
const form = document.getElementById('bookingForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Здесь можно отправить данные на backend / Formspree / Telegram Bot API
  // Пример: fetch('https://formspree.io/f/XXXX', {method:'POST', body: new FormData(form)})
  console.log('Форма отправлена:', Object.fromEntries(new FormData(form)));

  note.hidden = false;
  form.reset();
  setTimeout(() => (note.hidden = true), 6000);
});
