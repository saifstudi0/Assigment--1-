//--------------------> Section 1 - Basic Loops 


// Part A - for Loop 


// --------------> Q 1. Print Numbers 

for (let i = 1; i <= 10; i++){
    console.log(i);
}




// -------------------> Q 2. Print Even Numbers (1 to 20)

for (let i = 2; i <= 20; i+= 2){
    console.log(i);
}




// Q3. Print Odd Numbers (1 to 20

for (let i = 1; i <= 20; i+= 2){
    console.log(i);
}




// Q5. Sum of Numbers (1 to 10)

let total = 0;
for (let i = 1; i <= 10; i++){
    total +=1;
}
console.log("the sum is", total);




// Q6. Multiplication Table

const num = 9;
for (let i =1; i <=10; i++){
    console.log(`${num} * ${i} = ${num * i}` );
}

// ------------------------> Part B - while Loop <-----------------------





// Q7. Basic while Loop

let i = 1;
while(i<=10){
    console.log(i);
    i++;
}





// Q8. Sum of Even Numbers

let num =2;
let sum =0;

while (num <= 20){
    sum += num;
    num +=2;
}

console.log("Sum of Even Numbers", sum);




// Q9. Stop the Loop Using break

let  count = 1;
while(true){
    if (count===6){
        break;
    }
    console.log(count);
    count++;
}




// Q10. Skip a Number

let n = 0;
while (n<10){
    n++;

    if (n===5){
        continue;
    }
    console.log(n);
}


//-------------------------------------------> Section 2 - Functions <--------------------------------------





// Q11. Function with a Parameter

function greetuser(name){
    console.log(`hello, ${name}`);
}
greetuser("Doraemon")






// Q12. Add Two Numbers

function addNumbers(num1 , num2){
    return num1 +num2;
}

let sum = addNumbers(15,25);
console.log("the sum is:", sum);






// Q13. Even or Odd Function

function evenOdd(num){
    if (num % 2===0){
        return "Even";
    }  else{
        return "Odd"
    }
}

console.log("7 is", evenOdd(7));
console.log("10 is", evenOdd(10));






// Q14. Square of a Number

function squareNumber(num) {
    return num * num;
}
console.log("The square of 5 is:", squareNumber(5));





// Q15. Largest of Two Numbers

function findLargest(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
console.log("The larger number is:", findLargest(42, 89));





// Q16. Calculate Total Price

function calculateTotal(price, quantity) {
    let total = price * quantity;
    console.log(`Total Price: ${total}`);
}
calculateTotal(100, 3);



//----------------------------------------> Section 3 - Functions with Loops <--------------------------------

// Q17. Print Numbers Using a Function

function printNumbers(n) {
    let output = "";
    
    for (let i = 1; i <= n; i++) {
        output += i + " "; 
    }
    
    console.log(output.trim()); 
}

printNumbers(5);





// Q18. Multiplication Table Function

function printTable(num) {
    console.log(`Multiplication Table for ${num}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
printTable(7);





// Q19. Sum from 1 to N

function sumNumbers(n) {
    let sum = 0;
    
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    
    return sum;
}
let result = sumNumbers(5);
console.log(`Output: ${result}`);