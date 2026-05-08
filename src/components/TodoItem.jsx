import { useDispatch } from 'react-redux'
import { toggleTodo, deleteTodo } from '../features/todosSlice'

function TodoItem({ todo }) {
  const dispatch = useDispatch()

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => dispatch(toggleTodo(todo.id))}
        className="todo-checkbox"
      />
      <span className="todo-text">{todo.text}</span>
      <button
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="btn btn-delete"
      >
        ✕
      </button>
    </div>
  )
}

export default TodoItem