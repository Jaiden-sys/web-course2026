import { useState, useEffect, useMemo, useCallback } from 'react';
import { selectTasks, readTasks, writeTasks } from './model';
import { createTask, toggleTask, removeTask } from './model';

export function useTodoController() {
  const [tasks, setTasks] = useState(() => readTasks());
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [storageError, setStorageError] = useState('');
  useEffect(() => {
    try {
      writeTasks(tasks);
      setStorageError('');
    } catch {
      setStorageError('Не удалось сохранить задачи в браузере.');
    }
  }, [tasks]);
  const add = useCallback(
    (text, completed) => setTasks((previous) => [...previous, createTask(text, completed)]),
    [],
  );
  const toggle = useCallback((id) => setTasks((previous) => toggleTask(previous, id)), []);
  const remove = useCallback((id) => setTasks((previous) => removeTask(previous, id)), []);
  const visible = useMemo(() => selectTasks(tasks, filter, sort), [tasks, filter, sort]);

  return {
    tasks,
    filter,
    sort,
    storageError,
    add,
    toggle,
    remove,
    setFilter,
    setSort,
    visible,
  };
}

export function useTodoFormController(onAdd) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);
  function submit(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value) {
      setError('Введите текст задачи.');
      return;
    }
    onAdd(value, completed);
    setText('');
    setError('');
  }

  return { text, setText, error, submit, completed, setCompleted };
}
