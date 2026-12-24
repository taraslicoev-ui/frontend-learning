// 1. Находим элементы
const counterEl = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const listEl = document.getElementById("list");
const sizeEl = document.getElementById("size");

// 2. Счётчик
let count = 0;

const renderCounter = () => {
  counterEl.textContent = count;
};

increaseBtn.addEventListener("click", () => {
  count++;
  renderCounter();
});

decreaseBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    renderCounter();
  }
});

// 3. Список
const items = [];

const renderList = () => {
  listEl.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
};

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;

  items.push(text);
  taskInput.value = "";
  renderList();
});

// 4. Размер окна
const renderSize = () => {
  sizeEl.textContent = `${window.innerWidth} × ${window.innerHeight}`;
};

renderSize();
window.addEventListener("resize", renderSize);
