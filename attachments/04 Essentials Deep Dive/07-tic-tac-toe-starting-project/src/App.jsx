import { useState } from "react";
import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx'

function deriveActivePlayer(gameLog) {
  let currentPlayer = 'X';

  if (gameLog.length > 0 && gameLog[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}

function App() {
  const [gameLog, setGameLog] = useState([]);
  // const [activePlayer, setActivePlayer] = useState('X');

  let activePlayer = deriveActivePlayer(gameLog);

  function handleSelectSquare(rowIndex, colIndex) {
    // setActivePlayer((currentPlayer) => (currentPlayer === 'X' ? 'O' : 'X'));
    setGameLog((currentLog) => {
      let currentPlayer = deriveActivePlayer(currentLog);

      return [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...currentLog
      ];
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" isActive={activePlayer === 'X'} />
          <Player name="Player 2" symbol="O" isActive={activePlayer === 'O'} />
        </ol>
        <GameBoard
          onSelectSquare={handleSelectSquare}
          turns={gameLog}
        />
      </div>

      <Log turns={gameLog} />
    </main>
  )
}

export default App
