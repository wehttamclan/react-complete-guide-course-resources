import { useState } from "react";
import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx'
import { WINNING_COMBINATIONS } from "./winning-combinations.js";
import GameOver from './components/GameOver.jsx'

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];


function deriveActivePlayer(gameLog) {
  let currentPlayer = 'X';

  if (gameLog.length > 0 && gameLog[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}


function App() {
  const [players, setPlayers] = useState({
    X: 'Player 1',
    O: 'Player 2'
  });
  const [gameLog, setGameLog] = useState([]);

  let activePlayer = deriveActivePlayer(gameLog);

  // DO NOT update the initialGameBoard directly. Update them in an immutable way. Create a deep copy, because React schedules updates asynchronously.
  let gameBoard = initialGameBoard.map((row) => [...row]);

  // DO - Use derived state - try to manage a least state as possible and derive it from other state or props
  gameLog.forEach((turn) => {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  });

  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const [first, second, third] = combination;

    const firstSquare = gameBoard[first.row][first.column];
    const secondSquare = gameBoard[second.row][second.column];
    const thirdSquare = gameBoard[third.row][third.column];
    const isWinner = firstSquare && firstSquare === secondSquare && firstSquare === thirdSquare;

    if (isWinner) {
      winner = players[firstSquare];
    }
  }

  const isDraw = !winner && gameLog.length === 9;

  function handleSelectSquare(rowIndex, colIndex) {
    setGameLog((currentLog) => {
      let currentPlayer = deriveActivePlayer(currentLog);

      return [
        {
          square: { row: rowIndex, col: colIndex },
          player: currentPlayer
        },
        ...currentLog
      ];
    });
  }

  function handlePlayAgain() {
    setGameLog([]);
    activePlayer = 'X';
  }

  function handleSetPlayerName(symbol, newName) {
    setPlayers((currentPlayers) => {
      return {
        ...currentPlayers,
        [symbol]: newName
      };
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" isActive={activePlayer === 'X'} onChangeName={handleSetPlayerName} />
          <Player name="Player 2" symbol="O" isActive={activePlayer === 'O'} onChangeName={handleSetPlayerName} />
        </ol>
        {(winner || isDraw) && <GameOver winner={winner} onPlayAgain={handlePlayAgain} />}
        <GameBoard
          onSelectSquare={handleSelectSquare}
          board={gameBoard}
        />
      </div>

      <Log turns={gameLog} />
    </main>
  )
}

export default App
