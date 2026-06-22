let randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {

    let guess = Number(document.getElementById("guessInput").value);

    let message = document.getElementById("message");

    if (guess === randomNumber) {
        message.innerHTML = "🎉 Correct! You guessed the number.";
    }
    else if (guess < randomNumber) {
        message.innerHTML = "📉 Too Low! Try Again.";
    }
    else {
        message.innerHTML = "📈 Too High! Try Again.";
    }
}