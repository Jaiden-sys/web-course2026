import { useTodoFormController } from '../controller';
import TodoFormView from './TodoFormView';
export default function TodoForm({ onAdd }) {
  return <TodoFormView {...useTodoFormController(onAdd)} />;
}
