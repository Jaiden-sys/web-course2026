
let tasks = [];            
let nextId = 1;            
let currentFilter = 'all'; 

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const warning = document.getElementById('warning');
const filtersBox = document.getElementById('filters');
const list = document.getElementById('task-list');
const counter = document.getElementById('counter');

//Отрисовка
function getVisibleTasks() {
  return tasks.filter(function (task) {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = 'task' + (task.completed ? ' completed' : '');
  li.dataset.id = task.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.setAttribute('aria-label', 'Выполнено');

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.text; 

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'delete';
  del.textContent = 'Удалить';

  li.append(checkbox, text, del);
  return li;
}

function render() {
  // список
  list.innerHTML = '';
  const visible = getVisibleTasks();

  if (visible.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Задач нет';
    list.append(empty);
  } else {
    visible.map(createTaskElement).forEach(function (li) {
      list.append(li);
    });
  }

  // счётчик
  const completedCount = tasks.filter(function (t) { return t.completed; }).length;
  const activeCount = tasks.length - completedCount;
  counter.textContent = 'Осталось: ' + activeCount + ', Выполнено: ' + completedCount;

  // подсветка активного фильтра
  filtersBox.querySelectorAll('.filter').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.filter === currentFilter);
  });
}

//Действия над данными
function addTask(text) {
  tasks.push({ id: nextId++, text: text, completed: false });
  render();
}

function toggleTask(id) {
  tasks = tasks.map(function (task) {
    return task.id === id ? { ...task, completed: !task.completed } : task;
  });
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  render();
}

// События
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = input.value.trim();

  if (text === '') {
    warning.hidden = false;
    input.focus();
    return;
  }

  warning.hidden = true;
  addTask(text);
  input.value = '';
  input.focus();
});

input.addEventListener('input', function () {
  warning.hidden = true;
});

// делегирование: один обработчик на весь список
list.addEventListener('click', function (event) {
  const li = event.target.closest('.task');
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.matches('input[type="checkbox"]')) {
    toggleTask(id);
  } else if (event.target.matches('.delete')) {
    deleteTask(id);
  }
});

filtersBox.addEventListener('click', function (event) {
  const btn = event.target.closest('.filter');
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  render();
});

render();