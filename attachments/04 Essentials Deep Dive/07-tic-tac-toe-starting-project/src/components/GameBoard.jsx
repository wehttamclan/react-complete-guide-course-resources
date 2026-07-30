import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];


export default function GameBoard() {
  const [playerTurn, setPlayerTurn] = useState('X');
  const [gameBoard, setGameBoard] = useState(initialGameBoard);

  function handleCellClick(rowIndex, colIndex) {
    setGameBoard((currentGameBoard) => {
      if (currentGameBoard[rowIndex][colIndex]) {
        return currentGameBoard;
      }
      // DO NOT update the initialGameBoard directly. Update them in an immutable way. Create a deep copy, because React schedules updates asynchronously.
      const newGameBoard = [...currentGameBoard.map((row) => [...row])];
      newGameBoard[rowIndex][colIndex] = playerTurn;
      return newGameBoard;
    });
    setPlayerTurn((currentPlayer) => (currentPlayer === 'X' ? 'O' : 'X'));
  }

  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => handleCellClick(rowIndex, colIndex)}>
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  )
}
