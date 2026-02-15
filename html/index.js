// NUMBER 1

function checkAge() {
    // 1. Get the value from the input field
    let age = document.getElementById("ageInput").value;
    let resultText = document.getElementById("result");

    // 2. Perform the logic
    if (age >= 18) {
        resultText.innerHTML = "You are an adult";
        resultText.style.color = "green";
    } else {
        resultText.innerHTML = "You are a minor";
        resultText.style.color = "red";
    }
}
