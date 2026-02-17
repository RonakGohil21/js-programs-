// 1 Calculate the sum of two numbers 
const sum = (a: number, b: number): number => a + b;

// 2 Calculate the difference between two numbers 
const dif = (a: number, b: number): number => a - b;

// 3 Functions to calculate the product of two numbers 
function multiplyNumbers(a: number, b: number): number {
  return a * b;
}
const result3: number = multiplyNumbers(5, 10);
console.log(result3);

// 4 Divide two numbers and handle division by zero 
const divide = (a: number, b: number): number | string => {
    if (b === 0) {
      return "Division by zero isn't allowed";
    }
    return a / b;
};

// 5 Calculate the square and cube of two numbers 
// (Fixed the variables square1 and cube1 which were not defined)
function calculateSquareAndCube(num1: number): void {
  let square: number = num1 * num1;
  let cube: number = num1 * num1 * num1;

  console.log(`--- Number 1 (${num1}) ---`);
  console.log(`Square: ${square}`);
  console.log(`Cube: ${cube}`);
}
calculateSquareAndCube(2);

// 6 Calculate the area of rectangle 
function areaOfRectangle(l: number, b: number): number {
  return l * b;
}
let lengthRec: number = 5;
let breadthRec: number = 6;
let areaRec: number = areaOfRectangle(lengthRec, breadthRec);
console.log('Area is : ' + areaRec);

// 7 Area of circle
let radius: number = 10;
let pi: number = 3.141592653589793238; // Or use Math.PI
function areaCircle(p: number, r: number): number {
    return p * r * r;
} 
let areaCir: number = areaCircle(pi, radius);
console.log("The area of the circle is: " + areaCir);

// 8 Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius: number): number {
  const fahrenheit: number = (celsius * 1.8) + 32;
  return fahrenheit;
}
const tempInCelsius: number = 25;
const tempInFahrenheit: number = celsiusToFahrenheit(tempInCelsius);
console.log(`${tempInCelsius}C is equal to ${tempInFahrenheit}F.`);

// 9 Simple interest calculator 
let P: number = 1, R: number = 1, T: number = 1;
let SI: number = (P * T * R) / 100;
console.log("Simple Interest = " + SI);

// 10 Check whether the number is even or odd 
function checkOddOrEven(number: number): string {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
console.log(checkOddOrEven(-2));
console.log(checkOddOrEven(4)); 
console.log(checkOddOrEven(7)); 

// 11 Check if the number is negative, positive or zero 
const inputStr: string | null = prompt("Enter a number: ");
const inputNumber: number = inputStr ? Number(inputStr) : 0;

if (inputNumber >= 0) {
    if (inputNumber === 0) {
        console.log("The number is zero");
    } else {
        console.log("The number is positive");
    }
} else {
    console.log("The number is negative");
}

// 12 Check the largest of two numbers using if-else statements 
let num1_12: number = 10;
let num2_12: number = 5;
let largestNum12: number;

if (num1_12 > num2_12) {
    largestNum12 = num1_12;
    console.log(largestNum12 + " is the larger number.");
} else if (num2_12 > num1_12) {
    largestNum12 = num2_12;
    console.log(largestNum12 + " is the larger number.");
} else {
    console.log("Both numbers are equal.");
}

// 13 Check the largest of two numbers using conditional (ternary) statements 
let num1_13: number = 10;
let num2_13: number = 5;
let largestNum13: number | string = (num1_13 > num2_13) ? num1_13 : ((num2_13 > num1_13) ? num2_13 : "Equal");
console.log(typeof largestNum13 === "number" ? largestNum13 + " is the larger number." : "Both numbers are equal.");

// 14 Checking eligibility for voting
function checkVotingEligibility(age: number): void {
    if (age < 0) {
        console.log("Invalid Age: Age cannot be negative.");
    } else if (age >= 18) {
        console.log("Eligible to vote.");
    } else {
        console.log("Not eligible to vote.");
    }
}
checkVotingEligibility(20); 
checkVotingEligibility(15); 

// 15 Grade calculator 
function calculateGrade(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}
let studentScore: number = 85;
let grade: string = calculateGrade(studentScore);
console.log(`Grade: ${grade}`); 

// 16 Check leap year 
// (Fixed the rogue semicolon inside the if condition)
function isLeapYear(year: number): void {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        console.log("Input year:", year, "is a Leap Year");
    } else {
        console.log("Input year:", year, "is NOT a Leap Year");
    }
}
let inputYear: number = 2020;
isLeapYear(inputYear);

// 17 Check if the number is divisible by 5 and 11 both 
function checkDivisibility(num: number): void {
  if (num % 5 === 0 && num % 11 === 0) {
    console.log(`${num} is divisible by both 5 and 11.`);
  } else {
    console.log(`${num} is not divisible by both 5 and 11.`);
  }
}
checkDivisibility(55);

// 18 Calculator using switch cases
const operator: string | null = prompt('Enter operator (either +, -, * or /):'); 
const num1_str: string | null = prompt('Enter first number: ');
const num2_str: string | null = prompt('Enter second number: '); 

// Convert string prompts to numbers
const n1: number = Number(num1_str);
const n2: number = Number(num2_str);
let calcResult: number;

switch (operator) {
    case '+':
        calcResult = n1 + n2;
        console.log(`${n1} + ${n2} = ${calcResult}`); 
        break;
    case '-':
        calcResult = n1 - n2;
        console.log(`${n1} - ${n2} = ${calcResult}`);
        break;
    case '*':
        calcResult = n1 * n2;
        console.log(`${n1} * ${n2} = ${calcResult}`);
        break;
    case '/':
        if (n2 !== 0) {
            calcResult = n1 / n2;
            console.log(`${n1} / ${n2} = ${calcResult}`);
        } else {
            console.log('Error: Division by zero is not possible.'); 
        }
        break;
    default:
        alert('Invalid operator. Please use +, -, *, or /.'); 
        break;
}

// 19 Calculate BMI (Added missing logic)
function calculateBMI(weightInKg: number, heightInMeters: number): number {
    return weightInKg / (heightInMeters * heightInMeters);
}
console.log(`Your BMI is: ${calculateBMI(70, 1.75)}`);

// 20 Calculate electricity bill
function calculateBill(units: number): number {
    let billAmount: number = 0;
    const rate1: number = 5; 
    const rate2: number = 7; 
    const rate3: number = 10; 

    if (units <= 100) {
        billAmount = units * rate1;
    } else if (units <= 200) {
        billAmount = (100 * rate1) + ((units - 100) * rate2);
    } else {
        billAmount = (100 * rate1) + (100 * rate2) + ((units - 200) * rate3);
    }
    return billAmount;
}

const unitsConsumed: number = 280;
const totalBill: number = calculateBill(unitsConsumed);
console.log(`The electricity bill for ${unitsConsumed} units is ${totalBill}`);