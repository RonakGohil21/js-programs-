// 1 calculate the sum of two numbers 

const sum = (a,b) => a + b;


// 2 Claculate the diffrenece between two numbers 

const dif = (a,b) => a-b;


// 3 Functions to calculate the producs of two numbers 

function multiplyNumbers(a, b) {
  return a * b;
}

const result = multiplyNumbers(5, 10);
console.log(result);


// 4 Devide two numbers and handle divison by zero 

const devide = (a,b) => {
    if(b === 0){
      return "Devision by zero isn't allow"
    }
    return a/b;
};


// 5 calculate the square and cube of two numbers 

function calculateSquareAndCube(num1) {
  let square = num1 * num1;
  let cube = num1 * num1 * num1;

  console.log(`--- Number 1 (${num1}) ---`);
  console.log(`Square: ${square1}`);
  console.log(`Cube: ${cube1}`);
}

calculateSquareAndCube(2);


// 6 calculate the area of ractangle 

function areaofRectangle(l,b) {
  let area = l*b;
  return area;
}

let l = 5;
let b = 6;
area = areaofRectangle(l,b);
console.log('Area is : ' +area);


// 7 Area of circle
let radius = 10;
let pi = 3.141592653589793238;
function areaCircle(p, r){
    return p *r *r;
} 
let area = areaCircle(pi, radius)
console.log("The area of the circle is: " + area);

//8 Convert Celsius to Fahrenheit

function celsiusToFahrenheit(celsius) {
  
  const fahrenheit = (celsius * 1.8 ) + 32;
  
  return fahrenheit;
}

const tempInCelsius = 25;
const tempInFahrenheit = celsiusToFahrenheit(tempInCelsius);

console.log(`${tempInCelsius}C is equal to ${tempInFahrenheit}F.`);


//9 Simple interest calculator 

let P = 1, R = 1, T = 1;

let SI = (P * T * R) / 100;

console.log("Simple Interest = " + SI);

//10 check wether the number is even or odd 

function checkOddOrEven(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

console.log(checkOddOrEven(-2));
console.log(checkOddOrEven(4)); 
console.log(checkOddOrEven(7)); 


//11 check the number is nagative positive or zero 

const number = prompt("Enter a number: ");

if (number >= 0) {
    if (number == 0) {
        console.log("The number is zero");
    } else {
        console.log("The number is positive");
    }
} else {
    console.log("The number is negative");
}

//12 check the largest of two numbers using if else statements 

let num1 = 10;
let num2 = 5;
let largestNum;

if (num1 > num2) {
    largestNum = num1;
    console.log(largestNum + " is the larger number.");
} else if (num2 > num1) {
    largestNum = num2;
    console.log(largestNum + " is the larger number.");
} else {
    console.log("Both numbers are equal.");
}

//13 check the largest of two numbers using conditional statements 

let num1 = 10;
let num2 = 5;
let largestNum;

if (num1 > num2) {
    largestNum = num1;
    console.log(largestNum + " is the larger number.");
} else if (num2 > num1) {
    largestNum = num2;
    console.log(largestNum + " is the larger number.");
} else {
    console.log("Both numbers are equal.");
}

//14 checking eligibility for voting

function checkVotingEligibility(age) {
    if (age < 0) {
        console.log("Invalid Age: Age cannot be negative.");
    } else if (age >= 18) {
        console.log("Eligible to vote.");
    } else {
        console.log("Not eligible to vote.");
    }
}

checkVotingEligibility(20); // Output: "Eligible to vote."
checkVotingEligibility(15); // Output: "Not eligible to vote."

// 15 grade calculator 

function calculateGrade(score) {
  if (score >= 90) {
    return 'A';
  } else if (score >= 80) {
    return 'B';
  } else if (score >= 70) {
    return 'C';
  } else if (score >= 60) {
    return 'D';
  } else {
    return 'F';
  }
}

let studentScore = 85;
let grade = calculateGrade(studentScore);
console.log(` Grade: ${grade}`); // Output: Grade: B

//16 check leap year 

function LeapYear(year) {
    if (
         (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    )
        console.log(" Input year:", year, "is a Leap Year");
    else
        console.log(
            " Input year:",
            year,
            "is NOT a Leap Year"
        );
}

let inputYear = 2020;
LeapYear(inputYear);

//17 check the number is devisible by 5 and 11 both 

function checkDivisibility(number) {
  if (number % 5 === 0 && number % 11 === 0) {
    console.log(`${number} is divisible by both 5 and 11.`);
  } else {
    console.log(`${number} is not divisible by both 5 and 11.`);
  }
}

checkDivisibility(55);

//18 calculator using switch cases

const operator = prompt('Enter operator (either +, -, * or /):'); //

const num1 = prompt('Enter first number: ');
const num2 = prompt('Enter second number: '); //

let result;


switch (operator) {
    case '+':
        result = num1 + num2;
        console.log(`${num1} + ${num2} = ${result}`); 
        break;

    case '-':
        result = num1 - num2;
        console.log(`${num1} - ${num2} = ${result}`);
        break;

    case '*':
        result = num1 * num2;
        console.log(`${num1} * ${num2} = ${result}`);
        break;

    case '/':
        if (num2 !== 0) {
            result = num1 / num2;
            console.log(`${num1} / ${num2} = ${result}`);
        } else {
            console.log('Error: Division by zero is not possible.'); //
        }
        break;

    default:
        alert('Invalid operator. Please use +, -, *, or /.'); //
        break;
}

// 19 calculate BMI 




//20 calculate electricity bill

function calculateBill(units) {
  
    let billAmount = 0;

    const rate1 = 5; 
    const rate2 = 7; 
    const rate3 = 10; 

    if (units <= 100) {
        billAmount = units * rate1;
    } else if (units <= 200) {
        billAmount = (100 * rate1) + ((units - 100) * rate2);
    } else {
        billAmount = (100 * rate1) + (100 * rate2) + ((units - 200) * rate3);
    }

    return billAmount;
}

const unitsConsumed = 280;
const totalBill = calculateBill(unitsConsumed);
console.log(`The electricity bill for ${unitsConsumed} units is ${totalBill}`);











