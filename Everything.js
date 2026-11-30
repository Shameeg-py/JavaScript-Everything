// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.

function sum(v) {
  let o = 0;

  if (typeof v === "number" && v % 1 === 0) {
    //calculate till the number
    for (let t = 0; t <= v; t++) {
      o += t;
    }
    return o;
  } else {
    console.log("The value passed is not a number");
  }
}
console.log("this is the sum of 5: " + `${sum(5)}`);
console.log("this is the sum of 5.5: " + `${sum(5.5)}`);
console.log("this is the sum of 10: " + `${sum(10)}`);
console.log("this is the sum of 7.987: " + `${sum(7.987)}`);
console.log("this is the sum of 79: " + `${sum(79)}`);

// TODO: Creahte a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(g) {
  let f = 1;

  for (let d = 1; d <= g; d++) {
    f *= d;
  }
  return f;
}

console.log(factorial(5));
console.log(factorial(5.5));
console.log(factorial(10));
console.log(factorial(7.987));
console.log(factorial(79));

// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8//output 1,25
function funkyMath(...argument) {
  if (argument.length === 2) {
    return argument[1] - argument[0];
  } else if (argument.length === 3) {
    return argument[0] + argument[1] + argument[2];
  } else if (argument.length === 4) {
    return (argument[0] + argument[1]) / (argument[2] + argument[3]);
  } else {
    return "PLease only enter 2 , 3 or 4 numbers";
  }
}
console.log(funkyMath(8, 2));
console.log(funkyMath(8, 2, 3));
console.log(funkyMath(8, 2, 3, 5));

// // TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];
let evenNumbers = [];
for (let m of numbers) {
  if (m % 2 !== 0) {
    oddNumbers.push(m);
  } else if (m % 2 === 0) {
    evenNumbers.push(m);
  }
}
console.log(oddNumbers);
console.log(evenNumbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
  firstName: "Shameeg",
  lastName: "Minter",
  age: 19,
  favColor: "Red",
  dreamCar: "BMW M3 GTR",
};
// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favFood = "briyani";
// TODO: . Now delete the age property from the object.
delete me.age;
console.log(me);
