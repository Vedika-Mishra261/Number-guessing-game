const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const secretNumber = Math.floor(Math.random() * 20) + 1;
let attemptsLeft = 5;

console.log("\n=== NUMBER GUESSING GAME ===");
console.log("Guess a number between 1 and 20. You have 5 attempts.");

function askGuess() {
  if (attemptsLeft === 0) {
    console.log(`Game over! The number was ${secretNumber}.`);
    rl.close();
    return;
  }

  rl.question("Enter your guess: ", (answer) => {
    const guess = Number(answer);

    if (answer.trim() === "" || !Number.isInteger(guess)) {
      console.log("Enter a valid whole number.");
      askGuess();
      return;
    }
    if (guess < 1 || guess > 20) {
      console.log("Enter a number between 1 and 20.");
      askGuess();
      return;
    }

    if (guess === secretNumber) {
      console.log("Congratulations! You guessed correctly.");
      rl.close();
      return;
    } else if (guess < secretNumber) {
      console.log("Too low! Try a bigger number.");
    } else {
      console.log("Too high! Try a smaller number.");
    }

    attemptsLeft--;
    console.log(`Attempts remaining: ${attemptsLeft}`);
    askGuess();
  });
}
askGuess();
