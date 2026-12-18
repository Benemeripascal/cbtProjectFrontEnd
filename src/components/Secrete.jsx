
import { useState } from "react";

function Secrete() {
  // The secret word
  const secretWord = "house";

  // Store the letters guessed by the user
  const [guessedLetters, setGuessedLetters] = useState([]);

  // Store the letter entered by the user
  const [letter, setLetter] = useState("");

  // Display the secret word with guessed letters revealed
  const displayWord = secretWord
    .split("")
    .map((char) => (guessedLetters.includes(char) ? char : "*"))
    .join("");

  // Check whether the user has guessed the entire word
  const hasWon = displayWord === secretWord;

  // Handle the user's guess
  function handleGuess(e) {
    e.preventDefault();

    const guessedLetter = letter.toLowerCase().trim();

    // Ensure that the user enters exactly one letter
    if (!/^[a-z]$/.test(guessedLetter)) {
      alert("Please enter a single letter.");
      return;
    }

    // Prevent the user from guessing the same letter twice
    if (guessedLetters.includes(guessedLetter)) {
      alert("You have already guessed that letter.");
      setLetter("");
      return;
    }

    // Add the guessed letter to the array
    setGuessedLetters((previousLetters) => [...previousLetters, guessedLetter]);

    // Clear the input field
    setLetter("");
  }

  // Restart the game
  function restartGame() {
    setGuessedLetters([]);
    setLetter("");
  }

  return (
    <div className="game-container">
      <h1>Word Guessing Game</h1>

      <p>Guess the secret word one letter at a time!</p>

      <h2 className="word">{displayWord}</h2>

      {!hasWon ? (
        <form onSubmit={handleGuess}>
          <input
            type="text"
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            placeholder="Enter a letter"
            maxLength={1}
            disabled={hasWon}
          />

          <button type="submit">Guess</button>
        </form>
      ) : (
        <div>
          <h3>Congratulations! You guessed the word!</h3>

          <button onClick={restartGame}>Play Again</button>
        </div>
      )}

      <p>
        Letters guessed:{" "}
        {guessedLetters.length > 0 ? guessedLetters.join(", ") : "None"}
      </p>
    </div>
  );
}

export default Secrete;
