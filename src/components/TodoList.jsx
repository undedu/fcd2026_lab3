import { useSelector } from 'react-redux'
import TodoItem from './TodoItem'

function TodoList({ filter }) {
  const todos = useSelector((state) => state.todos.items)

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'active') return !todo.completed
    return true
  })

  if (filteredTodos.length === 0) {
    return <p className="empty-message">Нет задач</p>
  }

  return (
    <div className="todo-list">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default TodoList