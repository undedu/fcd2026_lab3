import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todosSlice'

function TodoForm() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      dispatch(addTodo(text.trim()))
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите новую задачу..."
        className="todo-input"
      />
      <button type="submit" className="btn btn-add">
        Добавить
      </button>
    </form>
  )
}

export default TodoForm