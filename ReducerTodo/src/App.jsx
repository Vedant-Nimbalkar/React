import React, { useReducer } from 'react'

import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

import {
  todoReducer,
  initialState
} from './reducer/todoReducer'

const App = () => {

  const [state, dispatch] = useReducer(
    todoReducer,
    initialState
  )

  return (
    <div
      style={{
        padding: "20px"
      }}
    >

      <h1>useReducer Todo App</h1>

      <TodoForm dispatch={dispatch} />

      <TodoList
        todos={state.todos}
        dispatch={dispatch}
      />

      <button
        style={{ marginTop: "20px" }}
        onClick={() =>
          dispatch({ type: "RESET" })
        }
      >
        Reset All
      </button>

    </div>
  )
}

export default App