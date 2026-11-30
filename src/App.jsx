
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

// Create the Tic-Tac-Toe game board.
function Board({ xIsNext, squares, onPlay }) {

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

    // Send the updated board to the parent component.
    onPlay(nextSquares);
  }

  // Determine whether a player has won.
  const winner = calculateWinner(squares);

  // Detect a draw when all squares are occupied
  // and neither player has won.
  const isDraw =
    !winner && squares.every(square => square !== null);

  // Determine the message displayed above the board.
  let status;

  if (winner) {
    status = 'Winner: ' + winner;
  } else if (isDraw) {
    status = 'Draw!';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      {/* Display the current game status. */}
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

// Manage the overall game and its move history.
export default function App() {

  // Store every version of the game board.
  const [history, setHistory] = useState([
    Array(9).fill(null)
  ]);

  // Track the currently selected move.
  const [currentMove, setCurrentMove] = useState(0);

  // Determine whose turn it is based on the move number.
  const xIsNext = currentMove % 2 === 0;

  // Retrieve the board for the currently selected move.
  const currentSquares = history[currentMove];

  // Record a new move in the game history.
  function handlePlay(nextSquares) {

    // Remove future moves if a player has traveled
    // backward in history and makes a different move.
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      nextSquares
    ];

    // Update the game history.
    setHistory(nextHistory);

    // Move to the newest board.
    setCurrentMove(nextHistory.length - 1);
  }

  // Allow players to return to a previous move.
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  // Generate a button for every recorded move.
  const moves = history.map((squares, move) => {

    let description;

    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }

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

      {/* Display the move counter and game history. */}
      <div className="game-info">
        <p>Moves completed: {currentMove}</p>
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
