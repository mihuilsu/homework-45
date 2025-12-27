import { useSelector } from 'react-redux';
import { selectFilteredTodos } from '../redux/slices/todoSlice.js';
import TodoItem from './TodoItem.jsx';

const TodoList = () => {
  const todos = useSelector(selectFilteredTodos);

  if (todos.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400 text-lg">
        No tasks found
      </div>
    );
  }

  return (
    <div className="mb-5 max-h-96 overflow-y-auto">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;