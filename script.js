const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

const timeEl = document.getElementById("time");
const dayEl = document.getElementById("day");
const monthEl = document.getElementById("month");
const dateNumEl = document.getElementById("dateNum");
const yearEl = document.getElementById("year");

const days = ["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"];
const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];

function updateClock() {
  const now = new Date();

  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  // Analog rotation
  hourHand.style.transform = `translateX(-50%) rotate(${(h % 12) * 30 + m / 2}deg)`;
  minuteHand.style.transform = `translateX(-50%) rotate(${m * 6}deg)`;
  secondHand.style.transform = `translateX(-50%) rotate(${s * 6}deg)`;

  // Digital
  const hh = h.toString().padStart(2, "0");
  const mm = m.toString().padStart(2, "0");
  const ss = s.toString().padStart(2, "0");

  timeEl.innerText = `${hh}:${mm}:${ss}`;
  dayEl.innerText = days[now.getDay()];
  monthEl.innerText = months[now.getMonth()];
  dateNumEl.innerText = now.getDate();
  yearEl.innerText = now.getFullYear();
}

setInterval(updateClock, 1000);
updateClock();
