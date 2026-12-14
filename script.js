const feedbackForm = document.getElementById("feedback-form");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const game = document.getElementById("game-choice").value;
    const feedback = document.getElementById("feedback").value.trim();
    const result = document.getElementById("feedback-result");

    if (game === "" || feedback.length < 3) {
        result.textContent = "Please choose a game and submit a response.";
        return;
    }

    result.textContent = "Feedback for " + game + ": " + feedback + " submitted.";
});
