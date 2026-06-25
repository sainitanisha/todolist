const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

/* =========================
   SAVE TO LOCALSTORAGE
========================= */
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

/* =========================
   RENDER TODOS
========================= */
function renderTodos() {
  list.innerHTML = "";

  let filtered = todos;

  if (currentFilter === "active") {
    filtered = todos.filter(t => !t.completed);
  } else if (currentFilter === "completed") {
    filtered = todos.filter(t => t.completed);
  }

  filtered.forEach(todo => {
    const li = document.createElement("li");
    li.dataset.id = todo.id;
    if (todo.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="actions">
        <button class="toggle">✔</button>
        <button class="edit">✏️</button>
        <button class="delete">🗑</button>
      </div>
    `;

    list.appendChild(li);
  });
}

/* =========================
   ADD TODO (CREATE)
========================= */
addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false
  });

  input.value = "";
  saveTodos();
  renderTodos();
});

/* =========================
   EVENT DELEGATION (CRUD)
========================= */
list.addEventListener("click", (e) => {
  const id = Number(e.target.closest("li").dataset.id);

  if (e.target.classList.contains("delete")) {
    todos = todos.filter(t => t.id !== id);
  }

  if (e.target.classList.contains("toggle")) {
    todos = todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  if (e.target.classList.contains("edit")) {
    const newText = prompt("Edit task:");
    if (newText) {
      todos = todos.map(t =>
        t.id === id ? { ...t, text: newText } : t
      );
    }
  }

  saveTodos();
  renderTodos();
});

/* =========================
   FILTERS
========================= */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

/* =========================
   INIT
========================= */
renderTodos();