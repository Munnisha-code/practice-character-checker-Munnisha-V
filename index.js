// Bring in the readline-sync library
const readlineSync = require('readline-sync');

// Ask the user for a word or phrase
let phrase = readlineSync.question("Enter a word or phrase: ");

// Ask the user for an index number
let index = readlineSync.question("Enter an index number: ");

// Convert the answer to a number
index = Number(index);

// Get the character at that position
let character = phrase[index];

// Show the result
console.log("The character at index " + index + " is: " + character);
