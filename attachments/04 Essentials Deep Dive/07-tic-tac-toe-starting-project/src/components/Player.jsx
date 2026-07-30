import { useState } from "react";

export default function Player({ name, symbol, isActive, onChangeName }) {
  // Click the edit button to change the player's name or symbol
  // Change the span elements to input fields when the edit button is clicked
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(name);

  const handleEditClick = () => {
    // DO NOT update state by directly referring to state variable.
    // Behind the scenes, React ensures that the state update is properly queued and applied, because React uses a virtual DOM to optimize updates. State updates are asynchronous and are batched by React for performance reasons.
    // setIsEditing(!isEditing); // => Schedules a state update to true
    // setIsEditing(!isEditing); // => Schedules a state update to true a second time

    // Passing a function to setIsEditing will use the proper value during its scheduled execution.
    setIsEditing((prevIsEditing) => !prevIsEditing);
    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  };

  const handleChange = (e) => {
    setPlayerName(e.target.value);
  };

  var playerNameElement = (
    <span className="player-name">{playerName}</span>
  )

  if (isEditing) {
    playerNameElement = (
      // Two way binding - when the input value changes, update the playerName state
      <input id="player-name-field" type="text" required value={playerName} onChange={handleChange} />
    );
  }

  var editButton = (
    <button onClick={handleEditClick}>Edit</button>
  )


  return (
    <li className={isActive ? 'active' : undefined}>
      <span className="player">
        {playerNameElement}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>


    </li>
  )
}