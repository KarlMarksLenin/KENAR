const entries = [
  {
    title: "День непослушного вопроса",
    thought: "Не всякое правило заслуживает послушания. Иногда первый шаг к свободе — спросить, зачем оно существует.",
    question: "Какое правило я соблюдаю, хотя давно не понимаю его смысла?",
    action: "Выбери одно привычное правило и спокойно выясни, кому и зачем оно нужно."
  },
  {
    title: "День чужого мнения",
    thought: "Чужое мнение может быть полезным советом, но не обязано становиться твоим решением.",
    question: "Чьё одобрение слишком часто управляет моими поступками?",
    action: "Сегодня прими одно небольшое решение без поиска чужого одобрения."
  },
  {
    title: "День личного маршрута",
    thought: "Общий маршрут удобен не всем. У тебя есть право выбрать направление самому.",
    question: "Куда бы я направился, если бы не боялся выглядеть странно?",
    action: "Сделай один небольшой шаг в сторону собственного интереса."
  }
];

const start = new Date(new Date().getFullYear(), 0, 1);
const now = new Date();
const dayOfYear = Math.floor(
  (new Date(now.getFullYear(), now.getMonth(), now.getDate()) - start) / 86400000
) + 1;

let offset = 0;

function render() {
  const day = Math.max(1, Math.min(365, dayOfYear + offset));
  const entry = entries[(day - 1) % entries.length];

  document.getElementById("day-number").textContent = `ДЕНЬ ${day} / 365`;
  document.getElementById("day-title").textContent = entry.title;
  document.getElementById("day-thought").textContent = entry.thought;
  document.getElementById("day-question").textContent = entry.question;
  document.getElementById("day-action").textContent = entry.action;

  document.getElementById("prev").disabled = day <= 1;
  document.getElementById("next").disabled = day >= 365;
}

document.getElementById("prev").addEventListener("click", () => {
  if (dayOfYear + offset > 1) offset--;
  render();
});

document.getElementById("next").addEventListener("click", () => {
  if (dayOfYear + offset < 365) offset++;
  render();
});

document.getElementById("today").addEventListener("click", () => {
  offset = 0;
  render();
});

render();
