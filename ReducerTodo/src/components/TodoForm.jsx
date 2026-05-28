import React, { useState } from 'react'

const TodoForm = ({ dispatch }) => {

  const [input, setInput] = useState("")

  function handleSubmit(e) {
    e.preventDefault()

    if (!input.trim()) return

    dispatch({
      type: "ADD_TODO",
      payload: input
    })

    setInput("")
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter Todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">
        Add Todo
      </button>

    </form>
  )
}

export default TodoForm