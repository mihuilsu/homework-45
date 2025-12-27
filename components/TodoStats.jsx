import { useSelector } from 'react-redux';
import { selectTodosStats } from '../redux/slices/todoSlice.js';

const TodoStats = () => {
  const stats = useSelector(selectTodosStats);

  return (
    <div className="flex justify-around p-4 bg-gray-50 rounded-lg font-semibold text-primary-500">
      <span>Total: {stats.total}</span>
      <span>Active: {stats.active}</span>
      <span>Completed: {stats.completed}</span>
    </div>
  );
};

export default TodoStats;