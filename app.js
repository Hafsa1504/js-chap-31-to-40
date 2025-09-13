// Q!:
let input = prompt("Enter a character:");

if (input.length === 1) {
    let charCode = input.charCodeAt(0);

    if (charCode >= 48 && charCode <= 57) {
        console.log("It's a number.");
    } else if (charCode >= 65 && charCode <= 90) {
        console.log("It's an uppercase letter.");
    } else if (charCode >= 97 && charCode <= 122) {
        console.log("It's a lowercase letter.");
    } else {
        console.log("It's a special character.");
    }
} else {
    console.log("Please enter only one character.");
}
// Q2:
let num1 = parseInt(prompt("Enter the first integer:"));
let num2 = parseInt(prompt("Enter the second integer:"));

if (num1 > num2) {
    console.log(num1 + " is larger.");
} else if (num2 > num1) {
    console.log(num2 + " is larger.");
} else {
    console.log("Both numbers are equal.");
}
//Q3:
let number = parseFloat(prompt("Enter a number:"));

if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}
//Q4:
let char = prompt("Enter a single character:").toLowerCase();

if (char.length === 1) {
    if ("aeiou".includes(char)) {
        console.log(true);  // It's a vowel
    } else {
        console.log(false); // Not a vowel
    }
} else {
    console.log("Please enter a single character.");
}
// a. Store correct password in a variable
let correctPassword = "mySecret123";

// b. Ask user to enter their password
let userPassword = prompt("Please enter your password:");

// c. Validate the two passwords
if (!userPassword) {
    // i. Check if password was entered
    console.log("Please enter your password.");
} else if (userPassword === correctPassword) {
    // ii. Passwords match
    console.log("Correct!");
} else {
    // ii. Passwords don't match
    console.log("Incorrect password.");
}
//Q6:
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

console.log(greeting); 
//Q7:
let time = parseInt(prompt("Enter time in 24-hour format (e.g. 1900 for 7 PM):"));

if (isNaN(time) || time < 0 || time > 2359) {
    console.log("Invalid time. Please enter a value between 0000 and 2359.");
} else if (time >= 0 && time < 1200) {
    console.log("Good morning!");
} else if (time >= 1200 && time < 1700) {
    console.log("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
    console.log("Good evening!");
} else {
    console.log("Good night!");
}
//chapter Array
//Q1:
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// Displaying the qualifications in the browser (if running in an HTML file)
document.write("<h2>Educational Qualifications in Pakistan:</h2>");
document.write("<ol>");
for (let i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");
//Q2:
let studentNames = ["Ali", "Sara", "John"];
let studentScores = [420, 380, 450];
const totalMarks = 500;

document.write("<h2>Student Scores & Percentages</h2>");

for (let i = 0; i < studentNames.length; i++) {
    let percentage = (studentScores[i] / totalMarks) * 100;
    document.write(
        `<p>Score of ${studentNames[i]} is ${studentScores[i]}. Percentage: ${percentage.toFixed(2)}%</p>`
    );
}
//Q3:
// Initialize array with color names
let colors = ["Red", "Green", "Blue"];
document.write("<h3>Initial Colors:</h3>" + colors.join(", ") + "<br><br>");

// a. Add color to the beginning
let colorBeginning = prompt("Which color do you want to add to the beginning?");
colors.unshift(colorBeginning);
document.write("<h3>After Adding to Beginning:</h3>" + colors.join(", ") + "<br><br>");

// b. Add color to the end
let colorEnd = prompt("Which color do you want to add to the end?");
colors.push(colorEnd);
document.write("<h3>After Adding to End:</h3>" + colors.join(", ") + "<br><br>");

// c. Add two more colors to the beginning
colors.unshift("Purple", "Orange");
document.write("<h3>After Adding Two Colors to Beginning:</h3>" + colors.join(", ") + "<br><br>");

// d. Delete the first color
colors.shift();
document.write("<h3>After Deleting First Color:</h3>" + colors.join(", ") + "<br><br>");

// e. Delete the last color
colors.pop();
document.write("<h3>After Deleting Last Color:</h3>" + colors.join(", ") + "<br><br>");

// f. Add color at user-defined index
let addIndex = parseInt(prompt("At which index do you want to add a color?"));
let colorToAdd = prompt("Enter the color name to add:");
colors.splice(addIndex, 0, colorToAdd);
document.write("<h3>After Adding Color at Index " + addIndex + ":</h3>" + colors.join(", ") + "<br><br>");

// g. Delete color(s) from user-defined index
let delIndex = parseInt(prompt("At which index do you want to delete color(s)?"));
let delCount = parseInt(prompt("How many colors do you want to delete?"));
colors.splice(delIndex, delCount);
document.write("<h3>After Deleting " + delCount + " Color(s) from Index " + delIndex + ":</h3>" + colors.join(", "));
//Q4:
// Store student scores in an array
let scores = [320, 230, 480, 120];

// Display original array
document.write("<h3>Scores of Students:</h3>" + scores.join(", ") + "<br><br>");

// Sort the array in ascending order
scores.sort(function(a, b) {
    return a - b;
});

// Display sorted array
document.write("<h3>Sorted Scores of Students (Ascending Order):</h3>" + scores.join(", "));
//Q5:
// Initialize cities array
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// Copy 3 cities (e.g., from index 1 to 3) using slice
let selectedCities = cities.slice(1, 4); // slice(start, end) — end is not included

// Display both arrays
document.write("<h3>Cities List:</h3>" + cities.join(", ") + "<br><br>");
document.write("<h3>Selected Cities List:</h3>" + selectedCities.join(", "));
//Q6:
// Given array
var arr = ["This ", " is ", " my ", " cat"];

// Convert to single string
var singleString = arr.join("");

// Display the result
document.write("<h3>Array:</h3>" + arr.join(", ") + "<br><br>");
document.write("<h3>String:</h3>" + singleString);
//Q7:
let queue = [];  // Create empty array

// Store values one by one
queue.push("First");
queue.push("Second");
queue.push("Third");

document.write("<h3>Queue after adding elements:</h3>" + queue.join(", ") + "<br><br>");

// Access and remove values in FIFO order
while (queue.length > 0) {
    let removed = queue.shift();  // Remove from front
    document.write("Removed: " + removed + "<br>");
}

document.write("<br><h3>Queue after removing all elements:</h3>" + queue.join(", "));
//Q8:
let stack = [];  // Create empty array

// Store values one by one
stack.push("First");
stack.push("Second");
stack.push("Third");

document.write("<h3>Stack after adding elements:</h3>" + stack.join(", ") + "<br><br>");

// Access and remove values in LIFO order
while (stack.length > 0) {
    let removed = stack.pop();  // Remove from end
    document.write("Removed: " + removed + "<br>");
}

document.write("<br><h3>Stack after removing all elements:</h3>" + stack.join(", "));
//Q9:
let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<label for='phones'>Select your phone manufacturer: </label>");
document.write("<select id='phones' name='phones'>");

for (let i = 0; i < manufacturers.length; i++) {
    document.write("<option value='" + manufacturers[i].toLowerCase() + "'>" + manufacturers[i] + "</option>");
}

document.write("</select>");

//Q2:
for (let i = 1; i <= 10; i++) {
            document.write(i + "<br>");
        }
//Q3:
let num = parseInt(prompt("Enter the table number:"));
let length = parseInt(prompt("Enter the length of the table:"));

for (let i = 1; i <= length; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}
//Q4:
let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
//Q5:
 // a. Counting
        document.write("<b>Counting:</b> ");
        for (let i = 1; i <= 15; i++) {
            document.write(i + (i < 15 ? ", " : ""));
        }
        document.write("<br><br>");

        // b. Reverse counting
        document.write("<b>Reverse counting:</b> ");
        for (let i = 10; i >= 1; i--) {
            document.write(i + (i > 1 ? ", " : ""));
        }
        document.write("<br><br>");

        // c. Even
        document.write("<b>Even:</b> ");
        for (let i = 0; i <= 20; i += 2) {
            document.write(i + (i < 20 ? ", " : ""));
        }
        document.write("<br><br>");

        // d. Odd
        document.write("<b>Odd:</b> ");
        for (let i = 1; i <= 19; i += 2) {
            document.write(i + (i < 19 ? ", " : ""));
        }
        document.write("<br><br>");

        // e. Series (with k)
        document.write("<b>Series:</b> ");
        for (let i = 2; i <= 20; i += 2) {
            document.write(i + "k" + (i < 20 ? ", " : ""));
        }
//Q6:
 let A = ["cake", "apple pie", "cookie", "chips", "patties"];
        
        let userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
        let item = userInput.toLowerCase(); // convert to lowercase for easy match
        let index = A.indexOf(item);

        if (index !== -1) {
            alert(item + " is available at index " + index + " in our bakery.");
        } else {
            alert("We are sorry, " + item + " is not available in our bakery.");
        }
//Q7:
let a = [24, 53, 78, 91, 12];
let largest = a[0];

for (let i = 1; i < a.length; i++) {
    if (a[i] > largest) {
        largest = a[i];
    }
}

console.log("The largest number is: " + largest);   
//Q8:
let b = [24, 53, 78, 91, 12];
let smallest = b[0];

for (let i = 1; i < b.length; i++) {
    if (b[i] < smallest) {
        smallest = b[i];
    }
}

console.log("The smallest number is: " + smallest); 
//Q9:
for (let i = 5; i <= 100; i += 5) {
            document.write(i + (i < 100 ? ", " : ""));
        }            





