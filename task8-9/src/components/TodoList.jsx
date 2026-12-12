import { memo } from 'react';
import TodoItem from './TodoItem';
export const MemoTodoItem = memo(TodoItem);
export default memo(function TodoList({ tasks, onToggle, onDelete }) {
  return tasks.length ? (
    <ul className="list">
      {tasks.map((task) => (
        <MemoTodoItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  ) : (
    <p className="empty">В этом списке пока нет задач.</p>
  );
});
