// Import the application's stylesheet.
import './App.css';

// Create a reusable square component.
// The value prop determines what appears inside the square.
function Square({ value }) {
  return (
    <button className="square">{value}</button>
  );
}

// Create the Tic-Tac-Toe game board.
export default function App() {
  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>

      {/* First row */}
      <div className="board-row">
        <Square value="1" />
        <Square value="2" />
        <Square value="3" />
      </div>

      {/* Second row */}
      <div className="board-row">
        <Square value="4" />
        <Square value="5" />
        <Square value="6" />
      </div>

      {/* Third row */}
      <div className="board-row">
        <Square value="7" />
        <Square value="8" />
        <Square value="9" />
      </div>
    </div>
  );
}