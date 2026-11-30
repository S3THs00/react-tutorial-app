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

    // Copy the board to preserve previous moves.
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

  // Store the history of every board configuration.
  const [history, setHistory] = useState([
    Array(9).fill(null)
  ]);

  // Track which historical move is currently displayed.
  const [currentMove, setCurrentMove] = useState(0);

  // Determine whose turn it is based on the move number.
  const xIsNext = currentMove % 2 === 0;

  // Retrieve the board associated with the selected move.
  const currentSquares = history[currentMove];

  // Save each new move to the game history.
  function handlePlay(nextSquares) {

    // Remove future moves if the player changes history.
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      nextSquares
    ];

    // Update the stored game history.
    setHistory(nextHistory);

    // Move to the newest board configuration.
    setCurrentMove(nextHistory.length - 1);
  }

  // Navigate to a previous move.
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // Generate a clickable button for every historical move.
  const moves = history.map((squares, move) => {

    // Create a description for the move.
    let description;

    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }

    // Return a list item containing the move button.
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>
          {description}
        </button>
      </li>
    );
  });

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

      {/* Display the interactive game history. */}
      <div className="game-info">
        <h2>Move History</h2>
        <ol>{moves}</ol>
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