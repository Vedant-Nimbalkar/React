import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React, { useReducer } from "react";

import Counter from "./components/Counter";
import Buttons from "./components/Buttons";

const initialState = 0;

function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return 0;

    default:
      return state;
  }
}

const App = () => {

  const [count, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h1>useReducer Counter App</h1>

      <Counter count={count} />

      <Buttons dispatch={dispatch} />

    </div>
  );
};

export default App;