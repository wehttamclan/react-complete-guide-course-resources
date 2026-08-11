import { useState, useRef } from "react";


export default function Player() {
  // DO NOT use (or limit the use of) refs to the extent you are manipulating the dom directly. React is a tool that does that for you.
  const inputPlayerName = useRef(null);
  
  const [outputName, setOutputName] = useState('unknown entity');

  function handleClick() {
    // ref's current property has access to all the methods and properties of the built-in, native HTML element (i.e. input's "value")
    setOutputName(inputPlayerName.current.value);
  }

  return (
    <section id="player">
      <h2>Welcome {outputName}</h2>
      <p>
        <input ref={inputPlayerName} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
