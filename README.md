# 📝 Redux Todo App

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.0.1-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

![ESLint](https://img.shields.io/badge/ESLint-8.55.0-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![npm](https://img.shields.io/badge/npm-10.2.4-CB3837?style=for-the-badge&logo=npm&logoColor=white)

A modern, feature-rich todo application built with React and Redux Toolkit, demonstrating best practices for state management and component architecture.

## ✨ Features

- ✅ **Add Tasks** - Create new todo items effortlessly
- ✅ **Mark Complete** - Toggle tasks between active and completed states
- ✅ **Delete Tasks** - Remove unwanted items with a single click
- ✅ **Smart Filtering** - View all, active, or completed tasks
- ✅ **Real-time Statistics** - Track your productivity at a glance
- ✅ **Responsive Design** - Beautiful UI on all screen sizes

## 🛠️ Tech Stack

- **Framework:** React 18.2.0
- **State Management:** Redux Toolkit 2.0.1
- **Build Tool:** Vite 5.0.8
- **Styling:** Tailwind CSS 3.4.0
- **Code Quality:** ESLint 8.55.0
- **Package Manager:** npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mihuilsu/homework-45
   cd homework-45
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 📂 Project Structure

```
my-redux-app/
├── src/
│   ├── redux/
│   │   ├── store.js              # Redux store configuration
│   │   └── slices/
│   │       └── todosSlice.js     # Todos slice with reducers & selectors
│   ├── components/
│   │   ├── TodoInput.jsx         # Input component for adding todos
│   │   ├── TodoItem.jsx          # Individual todo item component
│   │   ├── TodoList.jsx          # List container component
│   │   ├── TodoFilters.jsx       # Filter buttons component
│   │   └── TodoStats.jsx         # Statistics display component
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles with Tailwind
├── public/                       # Static assets
├── index.html                    # HTML template
├── package.json                  # Project dependencies
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
└── .eslint.config.js             # ESLint configuration
```

## 🎯 Redux Architecture

### Store Structure
```javascript
{
  todos: {
    items: Array<Todo>,
    filter: 'all' | 'active' | 'completed'
  }
}
```

### Actions
- `addTodo(text)` - Add a new todo item
- `toggleTodo(id)` - Toggle todo completion status
- `deleteTodo(id)` - Remove a todo item
- `setFilter(filter)` - Change active filter

### Selectors
- `selectAllTodos` - Get all todos
- `selectFilter` - Get current filter
- `selectFilteredTodos` - Get filtered todos based on current filter
- `selectTodosStats` - Get statistics (total, active, completed)

## 🎨 Styling

This project uses **Tailwind CSS** for styling with a custom configuration:

- **Primary Color:** Purple gradient (#667eea to #764ba2)
- **Component Design:** Clean, modern cards with smooth transitions
- **Responsive:** Mobile-first approach with breakpoints
- **Accessibility:** Proper contrast ratios and focus states

## 🔧 Configuration Files

### Tailwind CSS
Custom theme extensions in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#667eea',
        600: '#5568d3',
      },
    },
  },
}
```

### ESLint
Configured with React best practices and automatic code quality checks.

## 📚 Learning Resources

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Redux Hooks](https://react-redux.js.org/api/hooks)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Your Name**
- GitHub: [@author](https://github.com/mihuilsu)

---