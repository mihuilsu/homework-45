import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/slices/todoSlice.js';

const TodoInput = () => {
	const [text, setText] = useState('');
	const dispatch = useDispatch();

	const handleSubmit = () => {
		if (text.trim()) {
			dispatch(addTodo(text.trim()));
			setText('');
		}
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') {
			handleSubmit();
		}
	};

	return (
		<div className="flex gap-2 mb-5">
			<input
				type="text"
				value={text}
				onChange={(e) => setText(e.target.value)}
				onKeyDown={handleKeyDown}
				placeholder="Add a new task..."
				className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg text-base 
                   focus:outline-none focus:border-primary-500 transition-colors"
			/>
			<button
				onClick={handleSubmit}
				className="px-6 py-3 bg-primary-500 text-white rounded-lg font-semibold 
                   hover:bg-primary-600 hover:-translate-y-0.5 hover:shadow-lg 
                   transition-all duration-300"
			>
				Add
			</button>
		</div>
	);
};

export default TodoInput;