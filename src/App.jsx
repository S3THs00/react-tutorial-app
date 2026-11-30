// Import React's state management hook.
import { useState } from 'react';

// Import the application's stylesheet.
import './App.css';

// Create a reusable square that receives its value
// and click handler from the parent component.
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Create the Tic-Tac-Toe game board.
export default function App() {

  // Store the values of all nine squares.
  const [squares, setSquares] = useState(Array(9).fill(null));

  // Track whose turn it is.
  const [xIsNext, setXIsNext] = useState(true);

  // Handle a player's move.
  function handleClick(i) {

    // Prevent overwriting an occupied square
    // or continuing after a player has won.
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    // Create a copy of the current board.
    const nextSquares = squares.slice();

    // Place the current player's symbol.
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }

    // Update the board and switch players.
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  // Determine whether a player has won.
  const winner = calculateWinner(squares);

  // Display the winner or the next player's turn.
  let status;

  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>

      {/* Display the winner or current player's turn. */}
      <div className="status">
        {status}
      </div>

      {/* First row */}
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>

      {/* Second row */}
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>

      {/* Third row */}
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </div>
  );
}

// Check the board for a winning combination.
function calculateWinner(squares) {

  // Define all eight possible winning combinations.
  const lines = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Descending diagonal
    [2, 4, 6], // Ascending diagonal
  ];

  // Check each possible winning combination.
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    // Check whether all three squares contain the same symbol.
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }

  // Return null if nobody has won.
  return null;
}