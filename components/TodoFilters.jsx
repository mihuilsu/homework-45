import { useSelector, useDispatch } from 'react-redux';
import { selectFilter, setFilter } from '../redux/slices/todoSlice.js';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

const TodoFilters = () => {
  const currentFilter = useSelector(selectFilter);
  const dispatch = useDispatch();

  return (
    <div className="flex gap-2.5 mb-5 pb-5 border-b-2 border-gray-100">
      {FILTERS.map((filter) => (
        <button
          key={filter.value}
          onClick={() => dispatch(setFilter(filter.value))}
          className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all 
                      ${
                        currentFilter === filter.value
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default TodoFilters;