// Q ONE Function to print numbers from 1 to 10
function printNumbers() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}

// Call the function
printNumbers();


// Q TWO Function to print multiplication table
function multiplicationTable() {
    let num = prompt("Enter a number for table:");

    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}

// Call the function
multiplicationTable();


// Q THREE Function to check if a number is prime
function checkPrime() {
    let num = prompt("Enter a number to check the prime:");
    let isPrime = true;

    // Prime numbers must be greater than 1
    if (num <= 1) {
        isPrime = false;
    } else {
        // Check from 2 to num-1
        for (let i = 2; i < num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    // Display result
    if (isPrime) {
        console.log(num + " is a Prime Number");
    } else {
        console.log(num + " is NOT a Prime Number");
    }
}

// Call the function
checkPrime();


// Q FOUR Function to find the square of a number
function findSquare(num) {
    return num * num;
}

// Example usage
console.log(findSquare(5));   // Output: 25


// Q FIVE Function to perform basic operations
function calculate(num1, num2) {

    // Addition
    let sum = num1 + num2;

    // Subtraction
    let subtraction = num1 - num2;

    // Multiplication
    let multiplication = num1 * num2;

    // Display results
    console.log("Sum:", sum);
    console.log("Subtraction:", subtraction);
    console.log("Multiplication:", multiplication);
}

// Example usage
calculate(10, 5);


// Q SIX Function to calculate total and average
function totalAndAverage() {
    let total = 0;
    let number;

    // Loop runs 5 times to take input
    for (let i = 1; i <= 5; i++) {
        number = prompt("Enter number " + i + ":");
        total = total + Number(number);
    }

    // Calculate average
    let average = total / 5;

    // Display results
    console.log("Total = " + total);
    console.log("Average = " + average);
}

// Call the function
totalAndAverage(); 
   
//   -- results--
//Q 7 Function to assign grade based on marks
function checkGrade() {
    let marks = prompt("Enter student marks:");

    // Convert input to number
    marks = Number(marks);

    if (marks >= 80) {
        console.log("Grade A");
    } else if (marks >= 60) {
        console.log("Grade B");
    } else if (marks >= 40) {
        console.log("Grade C");
    } else {
        console.log("Fail");
    }
}

// Call the function
checkGrade();
