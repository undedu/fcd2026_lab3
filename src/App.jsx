import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import './App.css'

function App() {
  const [filter, setFilter] = useState('all')

  return (
    <div className="app">
      <header className="header">
        <div className="header-badge">ЛАБ 3</div>
        <h1>Управление состоянием с помощью Redux</h1>
        <p className="header-subtitle">To-Do List на Redux Toolkit</p>
        <div className="header-info">
          <span>Разработка полного цикла</span>
          <span className="separator">|</span>
          <span>Ушаков НД 2303</span>
          <span className="separator">|</span>
          <span>Redux + React</span>
        </div>
      </header>

      <main className="container">
        <div className="card">
          <h2>Добавить задачу</h2>
          <TodoForm />
        </div>

        <div className="card">
          <h2>Список задач</h2>
          <TodoFilter filter={filter} setFilter={setFilter} />
          <TodoList filter={filter} />
        </div>
      </main>

      <footer className="footer">
        <p>UBVT2303 &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App