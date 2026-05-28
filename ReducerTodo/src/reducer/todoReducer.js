export const initialState = {
  todos: []
}

export function todoReducer(state, action) {

  switch (action.type) {

    case "ADD_TODO":
      return {
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false
          }
        ]
      }

    case "DELETE_TODO":
      return {
        todos: state.todos.filter(
          (todo) => todo.id !== action.payload
        )
      }

    case "TOGGLE_TODO":
      return {
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      }

    case "RESET":
      return initialState

    default:
      return state
  }
}