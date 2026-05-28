import React from 'react'

const TodoItem = ({ todo, dispatch }) => {

  return (
    <div
      style={{
        marginTop: "10px",
        display: "flex",
        gap: "10px"
      }}
    >

      <h3
        style={{
          textDecoration: todo.completed
            ? "line-through"
            : "none"
        }}
      >
        {todo.text}
      </h3>

      <button
        onClick={() =>
          dispatch({
            type: "TOGGLE_TODO",
            payload: todo.id
          })
        }
      >
        Complete
      </button>

      <button
        onClick={() =>
          dispatch({
            type: "DELETE_TODO",
            payload: todo.id
          })
        }
      >
        Delete
      </button>

    </div>
  )
}

export default TodoItem