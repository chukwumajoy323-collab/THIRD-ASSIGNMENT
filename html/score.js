// Numberc 2
function analyzeNumber() {
    // Get the number from the input field and convert it to a float
    let num = parseFloat(document.getElementById("numInput").value);
    let output = document.getElementById("displayResult");

    // a. Check if Positive
    if (num > 0) {
        output.innerHTML = "Positive";
    } 
    // b. Check if Negative
    else if (num < 0) {
        output.innerHTML = "Negative";
    } 
    // c. Check if Zero
    else if (num === 0) {
        output.innerHTML = "Zero";
    } 
    else {
        output.innerHTML = "Please enter a valid number";
    }
}
// NUMBER 3
function calculateGrade() {
    // Stores the score from the input field
    let score = parseFloat(document.getElementById("scoreInput").value);
    let display = document.getElementById("gradeDisplay");
    let grade = "";

    // Logical checks for the grade ranges
    if (score >= 70 && score <= 100) {
        grade = "A";
    } else if (score >= 60) {
        grade = "B";
    } else if (score >= 50) {
        grade = "C";
    } else if (score >= 40) {
        grade = "D";
    } else if (score < 40 && score >= 0) {
        grade = "F";
    } else {
        grade = "Invalid Score";
    }

    display.innerHTML = "Grade: " + grade;
}

// NUMBER 4
function calculateSum() {
    // 1. Initialize the total variable at 0
    let total = 0;

   
    
    for (let i = 1; i <= 10; i++) {
        total += i; 
    }

    
    document.getElementById("sumResult").innerHTML = "The total sum is: <b>" + total + "</b>";
}


// NUMBER 5

function countEvens() {
    // 1. Initialize a counter to store the quantity
    let count = 0;

    // 2. Loop through numbers 1 to 100
    for (let i = 1; i <= 100; i++) {
        
        // 3. Check if the number is even
        if (i % 2 === 0) {
            count++; // Add 1 to our counter
        }
    }

    // 4. Print the final result
    document.getElementById("counterDisplay").innerHTML = 
        "There are <b>" + count + "</b> even numbers between 1 and 100.";
}


// NUMBER 6

// The core function
function findLargest(a, b, c) {
    // Math.max returns the largest of the numbers provided
    return Math.max(a, b, c);
}


function displayLargest() {
    
    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);
    let n3 = parseFloat(document.getElementById("num3").value);

    
    let largest = findLargest(n1, n2, n3);

   
    if (isNaN(largest)) {
        document.getElementById("maxResult").innerHTML = "Please enter all three numbers.";
    } else {
        document.getElementById("maxResult").innerHTML = "The largest number is: <b>" + largest + "</b>";
    }
}


// NUMBER 7

// 1. Create an array of names
const names = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

// Display the names on the page immediately
document.getElementById("namesList").innerHTML = names.join(", ");

function showCount() {
    // 2. Access the length property of the array
    let totalNames = names.length;

    // 3. Print the final total
    document.getElementById("countResult").innerHTML = 
        "There are <b>" + totalNames + "</b> names in the array.";
}
