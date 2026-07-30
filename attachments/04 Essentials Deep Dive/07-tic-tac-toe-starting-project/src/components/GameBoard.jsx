import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];


export default function GameBoard({ onSelectSquare, turns }) {
  // DO - Use derived state - try to manage a least state as possible and derive it from other state or props
  let gameBoard = initialGameBoard;

  turns.forEach((turn) => {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  });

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
      {gameBoard.map((row, rowIndex) => (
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
