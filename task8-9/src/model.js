export function createTask(text, completed = false) {
  return { id: crypto.randomUUID(), text, completed, createdAt: Date.now() };
}
export function toggleTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}
export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}
export function filterTasks(tasks, filter) {
  return tasks.filter(taskFilters[filter]?.matches ?? taskFilters.all.matches);
}

export const taskFilters = {
  all: { label: 'Все', matches: () => true },
  active: { label: 'Активные', matches: (task) => !task.completed },
  completed: { label: 'Завершённые', matches: (task) => task.completed },
};

export const taskSorts = {
  newest: { label: 'Сначала новые', compare: (a, b) => b.createdAt - a.createdAt },
  oldest: { label: 'Сначала старые', compare: (a, b) => a.createdAt - b.createdAt },
  alpha: { label: 'По алфавиту', compare: (a, b) => a.text.localeCompare(b.text, 'ru') },
};
export function selectTasks(tasks, filter = 'all', sort = 'newest') {
  return [...filterTasks(tasks, filter)].sort((taskSorts[sort] ?? taskSorts.newest).compare);
}
export function readTasks(storage = localStorage) {
  try {
    const data = JSON.parse(storage.getItem('react-tasks') ?? '[]');
    if (!Array.isArray(data)) return [];
    const ids = new Set();
    return data.filter(
      (task) =>
        task &&
        typeof task.id === 'string' &&
        !ids.has(task.id) &&
        ids.add(task.id) &&
        typeof task.text === 'string' &&
        task.text.trim() &&
        typeof task.completed === 'boolean' &&
        Number.isFinite(task.createdAt),
    );
  } catch {
    return [];
  }
}

export function writeTasks(tasks, storage = localStorage) {
  storage.setItem('react-tasks', JSON.stringify(tasks));
}
