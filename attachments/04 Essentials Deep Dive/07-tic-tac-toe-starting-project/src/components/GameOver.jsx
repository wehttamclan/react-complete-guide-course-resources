export default function GameOver({ winner, onPlayAgain }) {
  let winnerMessage = `${winner} wins!`

  if (!winner) {
    winnerMessage = "It's a tie!"
  }

  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      <p>
        {winnerMessage}
        <button onClick={onPlayAgain}>Play Again</button>
      </p>
    </div>
  )
} 