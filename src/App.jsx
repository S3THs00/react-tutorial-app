// Import React's state management hook.
import { useState } from 'react';

// Import the application's stylesheet.
import './App.css';

// Create a reusable square component.
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// Create the Tic-Tac-Toe board component.
function Board({ xIsNext, squares, onPlay }) {

  // Handle a player's move.
  function handleClick(i) {

    // Prevent overwriting squares or playing after a win.
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    // Copy the current board to preserve previous moves.
    const nextSquares = squares.slice();

    // Place the current player's symbol.
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }

    // Send the updated board to the parent component.
    onPlay(nextSquares);
  }

  // Determine whether a player has won.
  const winner = calculateWinner(squares);

  // Determine the game's current status.
  let status;

  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      {/* Display the game's current status. */}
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
    </>
  );
}

// Create the parent application component.
export default function App() {

  // Track whose turn it is.
  const [xIsNext, setXIsNext] = useState(true);

  // Store the history of every board configuration.
  const [history, setHistory] = useState([
    Array(9).fill(null)
  ]);

  // Retrieve the most recent board from the history.
  const currentSquares = history[history.length - 1];

  // Save each new move to the game history.
  function handlePlay(nextSquares) {

    // Preserve previous moves and append the new board.
    setHistory([...history, nextSquares]);

    // Switch to the next player.
    setXIsNext(!xIsNext);
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>

      {/* Display the current game board. */}
      <div className="game-board">
        <Board
          xIsNext={xIsNext}
          squares={currentSquares}
          onPlay={handlePlay}
        />
      </div>

      {/* Display the number of completed moves. */}
      <div className="game-info">
        <p>Moves completed: {history.length - 1}</p>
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

    // Determine whether all three symbols match.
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