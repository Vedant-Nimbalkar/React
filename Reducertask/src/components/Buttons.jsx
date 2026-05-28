import React from "react";

const Buttons = ({ dispatch }) => {

  return (
    <div>

      <button
        onClick={() =>
          dispatch({ type: "INCREMENT" })
        }
      >
        Increment
      </button>

      <button
        onClick={() =>
          dispatch({ type: "DECREMENT" })
        }
      >
        Decrement
      </button>

      <button
        onClick={() =>
          dispatch({ type: "RESET" })
        }
      >
        Reset
      </button>

    </div>
  );
};

export default Buttons;