import React, { useState } from "react";
import "./App.css";
import Dice from "./Dice/Dice";

function App() {
  const [dice, setDice] = useState(1);

  const rollDice = () => {
    setTimeout(() => {
      const random = Math.floor(Math.random() * 6) + 1;
      setDice(random);
    }, 2);
  };

  return (
    <div className="container">
      <h1>Dice Roller</h1>
      <Dice value={dice} />
      <button onClick={rollDice}>Roll Dice</button>
    </div>
  );
}

export default App;