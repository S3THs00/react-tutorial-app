
# React Tic-Tac-Toe Application

## Project Overview

This project was developed for CYBR-8470 at the University of Nebraska Omaha. The objective was to complete the official React Tic-Tac-Toe tutorial while demonstrating React fundamentals, component-based development, state management, and GitHub version control.

## Application Features

- Interactive 3x3 Tic-Tac-Toe board
- Reusable React components
- Alternating X and O player turns
- Prevention of overwriting occupied squares
- Automatic winner detection
- Prevention of additional moves after a winner is declared
- Automatic draw detection
- Game history tracking
- Interactive time travel between previous moves
- Ability to return to the beginning of the game
- Ability to change previous moves and create a new game history

## Technologies Used

- React
- JavaScript
- JSX
- HTML
- CSS
- Node.js
- npm
- Vite
- ESLint
- Git
- GitHub
- Visual Studio Code

## Installation and Execution

Clone the repository:

```bash
git clone https://github.com/S3THs00/react-tutorial-app.git
```

Navigate to the project directory:

```bash
cd react-tutorial-app
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in a web browser:

http://localhost:5173/

## Development Progress

The application was developed incrementally, with Git commits documenting the major stages of development.

### 1. Initial React Component

Created and styled the initial square component.

![Initial React Component](Images/Starter_App.webp)

### 2. Nine-Square Game Board

Expanded the reusable square component into a complete 3x3 Tic-Tac-Toe board.

![Nine-Square Board](Images/Nine_Square_Board.webp)

### 3. Winner Detection

Implemented logic to evaluate all eight possible winning combinations and identify the winning player.

![Winner Detection](Images/Winner_Detection.webp)

### 4. Game History

Implemented lifted state and game history tracking to preserve previous board configurations.

![Game History](Images/Game_History.webp)

### 5. Completed Application

Completed interactive gameplay, move history navigation, time travel, and draw detection.

![Completed Application](Images/Final.webp)

## Testing and Verification

The following functionality was implemented and evaluated during development:

- Player turn management
- Winner detection
- Draw detection
- Game history tracking
- Time travel functionality

### Production Build

The production build completed successfully using:

```bash
npm run build
```

### Source-Code Analysis

The React source files were successfully analyzed using ESLint:

```bash
npx eslint src
```

The targeted source-code analysis completed with exit code 0 and no reported errors or warnings.

## Additional Enhancements

Draw detection and a move counter were implemented as additional improvements beyond the core React tutorial.

## References

- [Official React Tic-Tac-Toe Tutorial](https://react.dev/learn/tutorial-tic-tac-toe)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [GitHub Documentation](https://docs.github.com/)

