import React, { useState } from "react";
import "./App.css";

const App = () => {
  // Generate random number
  const generateRandomNumber = () =>
    Math.floor(Math.random() * 100) + 1;

  const [randomNumber, setRandomNumber] = useState(
    generateRandomNumber()
  );
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [showNumber, setShowNumber] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // Handle guess
  const handleGuess = () => {
    if (guess === "") {
      setMessage("Enter a number");
      return;
    }

    const userGuess = Number(guess);
    const difference = Math.abs(randomNumber - userGuess);

    setAttempts((prev) => prev + 1);
    setShowNumber(true);

    if (userGuess === randomNumber) {
      setMessage("🎉 Correct! You guessed the number");
      setGameOver(true);
    } 
    else if (difference <= 5) {
      setMessage("🔥 Very Close!");
    } 
    else if (userGuess < randomNumber) {
      setMessage("📉 Too Low! Try a bigger number");
    } 
    else {
      setMessage("📈 Too High! Try a smaller number");
    }

    setGuess("");
  };

  // Restart game
  const restartGame = () => {
    setRandomNumber(generateRandomNumber());
    setGuess("");
    setMessage("");
    setAttempts(0);
    setShowNumber(false);
    setGameOver(false);
  };

  return (
    <div className="container">
      <div className="game-box">
        <h1>Number Guessing Game</h1>

        <p>Guess a number between 1 - 100</p>

        {/* Hidden number */}
        {showNumber && (
          <h2>Secret Number: {randomNumber}</h2>
        )}

        <input
          type="number"
          placeholder="Enter your guess"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={gameOver}
        />

        <button onClick={handleGuess}>
          Guess
        </button>

        <p className="message">{message}</p>

        <p>Attempts: {attempts}</p>

        <button
          className="restart-btn"
          onClick={restartGame}
        >
          Restart Game
        </button>
      </div>
    </div>
  );
};

export default App;