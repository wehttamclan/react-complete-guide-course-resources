export default function GameOver({ winner, onPlayAgain }) {
  let winnerElement = <p>{winner} wins!</p>

  if (!winner) {
    winnerElement = <p>It's a tie!</p>
  }

  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      <p>
        {winnerElement}
        <button onClick={(onPlayAgain)}>Play Again</button>
      </p>
    </div>
  )
} 