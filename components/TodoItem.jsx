import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/slices/todoSlice.js';

const TodoItem = ({ todo }) => {
	const dispatch = useDispatch();

	return (
		<div
			className={`flex items-center gap-3 p-4 bg-gray-50 rounded-lg mb-2.5 
                  transition-all duration-300 hover:bg-gray-100 
                  ${todo.completed ? 'opacity-60' : ''}`}
		>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => dispatch(toggleTodo(todo.id))}
				className="w-5 h-5 cursor-pointer"
			/>
			<span
				className={`flex-1 text-base text-gray-800 
                    ${todo.completed ? 'line-through text-gray-400' : ''}`}
			>
				{todo.text}
			</span>
			<button
				onClick={() => dispatch(deleteTodo(todo.id))}
				className="px-3 py-2 bg-red-500 text-white rounded-lg text-lg font-bold 
                   hover:bg-red-600 transition-colors cursor-pointer"
			>
				✕
			</button>
		</div>
	);
};

export default TodoItem;