// JS 40. Print numbers 1 to 10 for loop
for (let i = 1; i <= 10; i++) {
    console.log("Number:", i);
}
// JS 41. Print even numbers from 2 to 20 for loop
for (let i = 2; i <= 20; i += 2) {
    console.log("Number:", i);
}

// JS 42. Print even numbers from 10 to 1 using while loop
let i = 10;
while (i >= 1) {
    console.log("Even Number:", i); i--;
    i--;
}
//JS 43. Hello world using do-while loop
let y = 1; 
    do {
      console.log("Hello World!");
      y++; 
    } while (y <=5)

//JS 44. Array and using for of loop
let colours = ["Blue", "Red", "Green"];
for (let colour of colours) {
    console.log(colour);
}

//JS 45. Object and using for in loop
let student = { name: "Sumithra", age: "35", Education: "MBA" };
for (let key in student) {
    console.log(key + ":", student[key]);

}

//JS 46. Sum numbers 1 to 10 using for loop
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
    console.log("Sum of numbers from 1 to 10 is: " + sum)
}
//JS 47. First number greatet than 50 using break
let numbers = [10, 25, 48, 52, 60, 75];
let firstGreater = null;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        firstGreater = numbers[i];
        break;
    }
}
console.log("First number greater than 50 is: " + firstGreater);

//JS 48. Printing numbers divisible by 3 using continue
for (let i = 1; i <= 10; i++) {
    if (i % 3 === 0) {
        continue;
    }
    console.log(i);
}
// 49. Create a  multiplication table for 5 using a loop
let num = 5;

for (let i = 1; i <= 10; i++) {
    let result = num * i;
    console.log(`${num} x ${i} = ${result}`);
}


//JS 50. Reverse string using loop
let str = "Hello World";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}

console.log("Original String: " + str);
console.log("Reversed String: " + reversed);

//JS 51. Voweles in String
let count = 0;
let vowels = "aeiouAEIOU";

for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
        count++;
    }
}
console.log("String: " + str);
console.log("Number of vowels: " + count);

//JS 52. Largest number in array
let numbers1 = [45, 67, 89, 23, 90, 54];
let largest = numbers[0]; // Assume first number is largest initially

for (let i = 1; i < numbers1.length; i++) {
    if (numbers1[i] > largest) {
        largest = numbers1[i];
    }
}

console.log("Array: " + numbers1);
console.log("Largest number: " + largest);