import { useSelector, useDispatch } from 'react-redux'
import { clearCompleted } from '../features/todosSlice'

function TodoFilter({ filter, setFilter }) {
  const todos = useSelector((state) => state.todos.items)
  const dispatch = useDispatch()

  const stats = {
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }

  const filters = [
    { key: 'all', label: `Все (${stats.all})` },
    { key: 'active', label: `Активные (${stats.active})` },
    { key: 'completed', label: `Выполненные (${stats.completed})` }
  ]

  return (
    <div className="todo-filter">
      <div className="filter-buttons">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`filter-btn ${filter === f.key ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {stats.completed > 0 && (
        <button
          onClick={() => dispatch(clearCompleted())}
          className="btn btn-clear"
        >
          Очистить выполненные
        </button>
      )}
    </div>
  )
}

export default TodoFilter