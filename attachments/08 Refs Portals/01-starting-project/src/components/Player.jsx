import { useState } from "react";


export default function Player() {
  const [playerName, setPlayerName] = useState('');
  const [outputName, setOutputName] = useState('unknown entity');

  function handleNameChange(event) {
    setPlayerName(event.target.value);
  };

  function handleClick() {
    setOutputName(playerName);
  }

  return (
    <section id="player">
      <h2>Welcome {outputName}</h2>
      <p>
        <input value={playerName} onChange={handleNameChange} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
