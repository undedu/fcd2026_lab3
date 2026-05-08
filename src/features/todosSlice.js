import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  nextId: 1
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // Задание 3: Добавление задачи
    addTodo: (state, action) => {
      state.items.push({
        id: state.nextId,
        text: action.payload,
        completed: false
      })
      state.nextId += 1
    },
    
    // Задание 3: Удаление задачи
    deleteTodo: (state, action) => {
      state.items = state.items.filter(todo => todo.id !== action.payload)
    },
    
    // Задание 3: Переключение статуса
    toggleTodo: (state, action) => {
      const todo = state.items.find(todo => todo.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    
    // Задание 6: Очистка выполненных
    clearCompleted: (state) => {
      state.items = state.items.filter(todo => !todo.completed)
    }
  }
})

export const { addTodo, deleteTodo, toggleTodo, clearCompleted } = todosSlice.actions
export default todosSlice.reducer