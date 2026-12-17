// # 1. What Is an Array?
// What is the definition of an array in JavaScript?
// An array is a data structure used to store multiple values in a single variable.
// What is the technical term for the position of a value inside an array?
// The position of a value in an array is called its index.
// At which number does the index of an array always start?
// The index always starts at 0
// Given the array var numbers = [10, 20, 30, 40];, what value is stored at index 2?
// 30 Element is stores at index 2
// For the same array var numbers = [10, 20, 30, 40];, what is the index of the number 40?
// 3
//  2. Creating Arrays
// What are the two ways mentioned in the notes to create an array in JavaScript?
// 1.Using square brackets :
// 2. Using the Array constructor
// Which method of creating an array is recommended by the notes?
// Using square brackets :
// Write the syntax to create an array named students containing the names "Jenil", "Mahir", "Priyesha", and "Yashvi" using the recommended method.
// const students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
// Write the syntax to create an array named marks containing 85, 90, and 78 using the Array constructor.
// const marks = new Array(85, 90, 78);
// What keyword is used when instantiating an array using the constructor approach?
// the keyword is  new .
// # 3. Accessing Values in an Array
// What do you use to access a specific value stored in an array?
// Index (using square brackets [])
//WE access a specific value in an array by using its index inside square brackets.
// Example:
// var fruits = ["Apple", "Banana", "Mango"];
// console.log(fruits[1]);
// Given var students = ["Jenil", "Mahir", "Priyesha"];, what does console.log(students[0]); output?
// Answer:Jenil
// For the same array, what does console.log(students[2]); output?
// Answer:Priyesha
// What value does JavaScript return if you attempt to access an index that does not exist (such as students[10])?
// Answer:undefined
// Write a line of code to log the first element of an array named colors.
// example:color=["pink","green","yellow"]
// console.log(colors[0])
// # 4. Updating Values
// How do you update a specific value inside an existing JavaScript array?
// arrayName[index] = newValue;
// Given var marks = [80, 75, 90];, what code would you write to change the second element (75) to 95?
// marks[1]=95;
// After executing the update from the previous question, what will console.log(marks); output?
// console.log(marks); //new value updated
// True or False: You need to use a special built-in method like update() to change an array element's value.
// false (To update an array element, you simply assign a new value to the desired index.)
// Can you update a value at an index that is currently outside the bounds of the array? What happens if you assign a value to a much higher index?
// If you assign a value to an index that is outside the current size of the array, JavaScript automatically increases the array's length. Any indexes between the old last element and the new index become empty (empty slots).
// let numbers = [10, 20, 30];
// numbers[5] = 60;
// console.log(numbers);
// # 5. Array Length
// What is the name of the built-in property available on every JavaScript array that tells you how many items it contains?
// The built-in property that tells you how many items an array contains is length.
// Given var arr = [1, 2, 3, 4];, what does console.log(arr.length); output?
// 4
// If an array is empty (contains no elements), what is its length property equal to?
//0
// Why is the length property particularly useful when working with arrays?
// - Count the number of items in an array.
// - Loop through all elements.
// - Check whether an array is empty.
// Is length a function call (requiring parentheses ()) or a property?
// length is a property, not a function. It does not require parentheses ().
// # 6. Looping Through Arrays
// What are the two types of loops demonstrated in the notes for iterating through an array?
// - for loop
// - while loop
// In a standard for loop, what condition is typically used to ensure the loop stops before going out of bounds? (i < ...)
// i < arrayname.length
// 3. In the while loop example, where is the increment step (i++) placed relative to the array access statement?
// The i++ is placed after the array access statement inside the loop.
// 4. Write a for loop structure that prints every element of an array named students.
// while (i < students.length) {
//     console.log(students[i]);
//     i++;
// }
// 5. What happens if your loop condition incorrectly uses <= instead of < alongside students.length when accessing elements?
// The loop runs one extra time, trying to access an index that doesn't exist. The last output will be undefined.
// 6. Write a for...of loop that prints every element of an array named subject.
// for(const items of subjects){
//     console.log(item);
// }
// 7. What is the main advantage of using a for...of loop over a traditional for loop when you only need the values (and not the indices)?
// It is shorter, easier to read, and directly accesses each value without using an index.
// 8.Given const colors = ["Red", "Blue", "Green"];, what will the following code output?
// for (const color of colors) {
//     console.log(color, indexOf(color);
// }
// output: Red,0
// blue , 1
// green,2
// # 7. Adding Elements to Arrays
// 1. Which method is used to add an element at the end of an array?
// push()
// 2. Which method is used to add an element at the beginning of an array?
// unshift()
// 3. Given let nums = [1, 2, 3];, write the code to add 4 at the end using the appropriate method. What will console.log(nums); show after that?
// let nums = [1, 2, 3];
// nums.push(4);
// console.log(nums);
// 4. Continuing from the previous question, write the code to add 0 at the beginning. What will the final array look like?
// nums.unshift(0);
// console.log(nums);
// 5. True or False: push() and unshift() both modify the original array (they are mutating methods).
// True
// # 8. Removing Elements
// 1. Which method removes the last element of an array?
// pop()
// 2. Which method removes the first element of an array?
// shift()
// 3. Given let nums = [100, 200, 300, 400, 500];, what does nums.pop(); do, and what will the array contain after calling it?
// pop() removes the last element (500) from the array.
// 4. After the previous operation, what does nums.shift(); do, and what will the remaining array contain?
// After pop():
// nums = [100, 200, 300, 400];
// shift() removes the first element (100).
// 5. Do pop() and shift() return the removed element, or do they only modify the array?
// Both pop() and shift() return the removed element and also modify the original array.
// # 9. Searching in Arrays
// 1. What does the indexOf() method return when the searched value is found in the array?
// indexOf() returns the index position of the first occurrence of the searched value.
// 2. What does indexOf() return when the value is not present in the array?
// It returns -1.
// 3. Given:
// const names = ["Jenil", "Mahir", "Arjun"];
//1
// -1
// 5. Write a line of code that finds the index of "Priyesha" in an array named students.
// students.indexOf("Priyesha")
// # 10. Array with Different Data Types
// 1. Can a JavaScript array store values of different data types (e.g., number, string, boolean, null) in the same array?
// Yes,JavaScript arrays can store values of different data types in the same array.
// 2. Write the syntax to create an array named data that contains a number, a string, a boolean, and null.
// const data = [100, "Hello", true, null];
// 3. How can you check the data type of each element in such an array?
// Use the typeof operator.
// 4. Given:
// const data = [100, "Hello", true, null];
// "number"
// 5. What does:
// typeof data[2]
// "boolean"
// # 11. Array of Arrays (Matrix) – 2D Arrays

// 1. Create a 4×2 matrix and print all elements of the second column.
// const  matrix=[
//     [1,2],
//     [2,4],
//     [4,5],
//     [6,7]
// ];
// 2. Given this matrix of student marks, print only the marks of the third student.
// const marks = [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];
// console.log(marks[2])
// 3. Write code to find and print the total number of elements present in a 3×4 matrix.
// const matrix = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ];
// let total = 0;
// for (let i = 0; i < matrix.length; i++) {
//     total += matrix[i].length;
// }
// console.log(total);
// 4. Create a 3×3 matrix filled with numbers 1 to 9. Update the center element [1][1] to 0 and print the matrix.
// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// martix[1][1]=0
// 5. Access and print the element present at the first row and last column of any 3×3 matrix.
// const matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];
// console.log(matrix[0][2]);
// ## # 12. Real-World Example
// const marks = [
//     [85, 90, 92], // Jenil
//     [70, 75, 80], // Arjun
//     [88, 82, 89]  // Krishna
// ];

// for (let i = 0; i < marks.length; i++) {
//     const studentMarks = marks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average: " + avg);
// }
// marks[i] represents one student's complete marks array at the current loop position.
// 2. Why use marks.length instead of hard-coding 3?
// Because marks.length automatically tells us how many students are in the array.if length updates it updates automatically
// 3. What happens if one student has only 2 subject marks?
// const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
// 70 + 75 + undefined
// studentMarks[2]
// total:NaN
// const avg = total / 3;
// NaN / 3
// avg:NaN
// ## # 13. Common Mistakes
// 1. What does the following code output?
// const arr = [10, 20, 30];
// console.log(arr[3]);
// Index 3 does not exist, so JavaScript returns undefined.
// 2. Why is this code considered wrong?
// arr[arr.length] = 10;
// This code is not always wrong. In fact, it is a valid way to add an element at the end of an array.
// arr.length
// points to the next empty position, not the last element.
// Index:  0   1   2   3
// Value: 10  20  30  empty
// Correct the above code so that 40 is properly added at the end of the array on the place of 30:
// let arr = [10, 20, 30];
// arr.push(40);
// console.log(arr);
// 4. What is a "sparse array"?
// A sparse array is an array where some indexes are empty (missing values).
// The empty spaces are called holes.
// 5. True or False: Accessing an invalid index throws an error in JavaScript.
// False
// 6. Difference between an array and an object in JavaScript
// Array: Stores values using numbered indexes.
// Object: Stores data using named keys (properties).
// # 14. Practice Exercises
// ###  14. Practice Exercises

// 1. Given the array:\
//    `const numbers = [12, 7, 18, 25, 4, 9, 30];`\
//    Print only the **even numbers** using a loop.
// const numbers = [12, 7, 18, 25, 4, 9, 30];

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] % 2 === 0) {
//         console.log(numbers[i]);
//     }
// }
// 2. Given the array:\
//    `const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];`\
//    Print all city names in **reverse order** (last to first) using a loop.
// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];

// for (let i = cities.length - 1; i >= 0; i--) {
//     console.log(cities[i]);
// }
// 3. Given the array:\
//    `const scores = [12, 45, 7, 89, 23];`\
//  Find and print the **second largest** number.
// const scores = [12, 45, 7, 89, 23];

// let largest = scores[0];
// let secondLargest = scores[0];

// for (let i = 1; i < scores.length; i++) {
//     if (scores[i] > largest) {
//         secondLargest = largest;
//         largest = scores[i];
//     } else if (scores[i] > secondLargest && scores[i] < largest) {
//         secondLargest = scores[i];
//     }
// }

// console.log("Second Largest:", secondLargest);
// 4. Given the array:\
//    `const colors = ["Red", "Blue", "Green", "Yellow"];`\
//    Use `push()` to add `"Purple"` at the end and `unshift()` to add `"Black"` at the beginning. Then print the final array.
// const colors = ["Red", "Blue", "Green", "Yellow"];

// colors.push("Purple");
// colors.unshift("Black");

// console.log(colors);
// 5. Given the matrix:
//    const matrix = [     [10, 20, 30],     [40, 50, 60] ];
//    Calculate and print the **sum of all elements**.
// const matrix = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];

// let sum = 0;

// for (let i = 0; i < matrix.length; i++) {
//     for (let j = 0; j < matrix[i].length; j++) {
//         sum += matrix[i][j];
//     }
// }

// console.log("Sum =", sum);
// 6. Given the array:\
//    `const marks = [45, 67, 89, 32, 76, 91, 54];`\
//    Count how many numbers are **greater than 50** and print the count.
// const marks = [45, 67, 89, 32, 76, 91, 54];

// let count = 0;

// for (let i = 0; i < marks.length; i++) {
//     if (marks[i] > 50) {
//         count++;
//     }
// }

// console.log("Count =", count);
// 7. Given the matrix:
//    const matrix = [     [1, 2, 3],     [4, 5, 6],     [7, 8, 9] ];
//    Print only the **main diagonal elements** (1, 5, 9).
// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// for (let i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][i]);
// }
// # 15. Multiple Choice Questions
// Q1. What will be the output of the following code?

// const arr = [5, 10, 15, 20];
// console.log(arr[arr.length - 1]);
// a) 5
// b) 10
// c) 15
// d) 20
// Answer: d) 20
// Q2. Which of the following correctly adds an element at the beginning of an array?

// const arr = [10, 20, 30];
// a) arr.push(5)
// b) arr.pop(5)
// c) arr.unshift(5)
// d) arr.shift(5)
// Answer: c) arr.unshift(5)
// Q3. What does the following code print?

// const fruits = ["Apple", "Banana", "Mango"];
// console.log(fruits.indexOf("Orange"));
// a) 0
// b) 2
// c) -1
// d) undefined
// Answer: c) -1
// Q4. Which statement about JavaScript arrays is true?
// a) Arrays can only store numbers
// b) Arrays are always sorted
// c) Arrays can store mixed data types
// d) Array indexes start from 1
// Answer: c) Arrays can store mixed data types
// Q5. What is the output of this code?

// let nums = [1, 2, 3];
// nums.pop();
// nums.push(4);
// console.log(nums);
// a) [1, 2, 3, 4]
// b) [1, 2, 4]
// c) [2, 3, 4]
// d) [1, 2, 3]
// Answer: b) [1, 2, 4]
// Q6. In the following 2D array, what does matrix[2][1] return?

// const matrix = [
//     [10, 20],
//     [30, 40],
//     [50, 60]
// ];
// a) 30
// b) 40
// c) 50
// d) 60
// Answer: d) 60
// Q7. What will be printed?

// const data = [10, "Hello", false];
// console.log(typeof data[1]);
// a) number
// b) string
// c) boolean
// d) object
// Answer: b) string
// #16-A Mini Assignment 1: Shopping Cart Calculator
// Given Input:

// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];
// (Format: [Product Name, Price, Quantity])

// Tasks:

// Loop through the cart.
// For each item, calculate the total price (Price × Quantity).
// Print in this format:
// Product: Laptop
// Price: 45000
// Quantity: 1
// Item Total: 45000
// At the end, print the Grand Total of the entire cart.
// Bonus: Apply 10% discount if Grand Total > 50000 and show the final payable amount.
// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];

// let grandTotal = 0;

// for (let i = 0; i < cart.length; i++) {

//     let product = cart[i][0];
//     let price = cart[i][1];
//     let quantity = cart[i][2];

//     let itemTotal = price * quantity;

//     console.log("Product:", product);
//     console.log("Price:", price);
//     console.log("Quantity:", quantity);
//     console.log("Item Total:", itemTotal);
//     console.log("-------------------------");

//     grandTotal += itemTotal;
// }

// console.log("Grand Total:", grandTotal);

// if (grandTotal > 50000) {
//     let discount = grandTotal * 0.10;
//     let finalAmount = grandTotal - discount;

//     console.log("Discount (10%):", discount);
//     console.log("Final Payable Amount:", finalAmount);
// }
// #16-B Mini Assignment 2: Classroom Attendance Tracker
// Given Input:

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];
// (P = Present, A = Absent)

// Tasks:

// Loop through each student.
// Count total Presents and Absents.
// Calculate attendance percentage.
// Print in this format:
// Name: Jenil
// Present: 4
// Absent: 1
// Attendance: 80%
// Status: Good
// Status rule:
// ≥ 75% → Good
// < 75% → Low Attendance
// Bonus: Print the name of the student with highest attendance.
// #16-C Mini Assignment 3: Movie Rating Analyzer
// Given Input:

// const movies = [
//     ["Inception", [9, 8, 9, 10, 8]],
//     ["Avatar", [7, 8, 7, 6, 8]],
//     ["Interstellar", [10, 9, 9, 10, 9]],
//     ["Joker", [8, 7, 8, 9, 8]]
// ];
// Tasks:

// For each movie, calculate the average rating.
// Print in this format:
// Movie: Inception
// Ratings: 9 8 9 10 8
// Average Rating: 8.8
// Verdict: Excellent
// Verdict rules:
// Average ≥ 9 → Excellent
// Average ≥ 7 and < 9 → Good
// Average < 7 → Average
// Bonus: Find and print the movie with the highest average rating.