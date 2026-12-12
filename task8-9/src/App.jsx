import { useTodoController } from './controller';
import TodoView from './view';
export default function App() {
  return <TodoView {...useTodoController()} />;
}
