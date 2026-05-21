import React, { useReducer } from "react";
import "./TrafficLight.css";


export default function UseReducerHook() {

    // Initial State
const initialState = {
  light: "RED"
};

// Reducer Function
function reducer(state, action) {
  switch (action.type) {
    case "NEXT":
      switch (state.light) {
        case "RED":
          return { light: "YELLOW" };
        case "YELLOW":
          return { light: "GREEN" };
        case "GREEN":
          return { light: "RED" };
        default:
          return state;
      }

    case "RESET":
      return { light: "RED" };

    default:
      return state;
  }
}


  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="container">
      <h2>Traffic Light Controller</h2>

      <div className="traffic-light">
        <div className={`light red ${state.light === "RED" ? "active" : ""}`} />
        <div className={`light yellow ${state.light === "YELLOW" ? "active" : ""}`} />
        <div className={`light green ${state.light === "GREEN" ? "active" : ""}`} />
      </div>

      <div className="buttons">
        <button onClick={() => dispatch({ type: "NEXT" })}>
          Next
        </button>
        <button onClick={() => dispatch({ type: "RESET" })}>
          Reset
        </button>
      </div>

      <p>Current Light: {state.light}</p>
    </div>
  );
}