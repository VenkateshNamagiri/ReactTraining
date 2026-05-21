import React, { useState } from "react";

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);

  // Handle cell click
  const handleClick = (index) => {
    // Prevent overwriting
    if (board[index] !== "") return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  // Reset Game
  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
  };

  return (
    <div style={styles.container}>
      <h1>XO (Tic-Tac-Toe) Game</h1>

      <h2>Current Player: {isXTurn ? "X" : "O"}</h2>

      <div style={styles.board}>
        {board.map((cell, index) => (
          <div
            key={index}
            style={styles.cell}
            onClick={() => handleClick(index)}
          >
            {cell}
          </div>
        ))}
      </div>

      <button style={styles.button} onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },

  board: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 100px)",
    gap: "5px",
    justifyContent: "center",
    marginTop: "20px",
  },

  cell: {
    width: "100px",
    height: "100px",
    backgroundColor: "#f0f0f0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "40px",
    fontWeight: "bold",
    cursor: "pointer",
    border: "2px solid #333",
  },

  button: {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default App;