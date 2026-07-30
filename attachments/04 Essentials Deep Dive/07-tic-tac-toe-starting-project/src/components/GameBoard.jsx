import { useState } from "react";

export default function GameBoard({ onSelectSquare, board }) {
  // const [gameBoard, setGameBoard] = useState(initialGameBoard);

  // function handleCellClick(rowIndex, colIndex) {
  //   setGameBoard((currentGameBoard) => {
  //     if (currentGameBoard[rowIndex][colIndex]) {
  //       return currentGameBoard;
  //     }
  //     // DO NOT update the initialGameBoard directly. Update them in an immutable way. Create a deep copy, because React schedules updates asynchronously.
  //     const newGameBoard = [...currentGameBoard.map((row) => [...row])];
  //     newGameBoard[rowIndex][colIndex] = playerTurn;
  //     return newGameBoard;
  //   });

  //   onSelectSquare();
  // }

  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}>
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
