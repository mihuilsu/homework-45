import TodoInput from '../components/TodoInput.jsx';
import TodoFilters from '../components/TodoFilters.jsx';
import TodoList from '../components/TodoList.jsx';
import TodoStats from '../components/TodoStats.jsx';

const App = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-500 to-purple-700 py-5 px-5 flex flex-col items-center">
      <header className="text-center text-white mb-8">
        <h1 className="text-5xl font-bold mb-2.5 drop-shadow-lg">
          📝 Todo List with Redux
        </h1>
        <p className="text-xl opacity-95">
          Task management powered by Redux Toolkit
        </p>
      </header>

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl">
        <TodoInput />
        <TodoFilters />
        <TodoList />
        <TodoStats />
      </div>

      <footer className="mt-8 text-center text-white opacity-90">
        <p>Built with React + Redux Toolkit</p>
      </footer>
    </div>
  );
};

export default App;