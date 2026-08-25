
// Q 1. Basic Calculator

let a = 3;
let b = 4;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

// Q 2. Swap Two Numbers

let a = 10;
let b = 20;

console.log("Before Swapping:- ");
console.log("a =", a);
console.log("b =", b);

let temp = a;
a = b;
b = temp;

console.log("After Swapping:-");
console.log("a =", a);
console.log("b =", b);




// Q 3. Student Marks

let subject1 = 75;
let subject2 = 80;
let subject3 = 95;

let total = subject1 + subject2 + subject3;
let average_marks = total /3;
let percentage = (total / 300) * 100;

console.log(total);
console.log(average_marks);
console.log(percentage + "%" );



// Q 4. Shopping Bill

let products = 5566;
let quantity = 7;

let bill = products * quantity;
let discount = bill * 10/100;
let final = bill - discount;

console.log("Quantity := ", quantity);
console.log("original amount :- ", bill);
console.log("discount :- ", discount);
console.log("amount after discount :- ", final);



// Q 5. Area Calculator

//  Area of rectangle 

let l = 10;
let w = 20;

let areaofrectangle = l * w;
let rectangle_perimeter = 2 * (l + w);

console.log("total area :- ", areaofrectangle, "m²");
console.log("Perimeter of Rectangle :- ", rectangle_perimeter + "cm"); 


// Q 6. Even or Odd 

let a = 4;

if (a % 2 === 0){
    console.log("Even Number");
} else{
    console.log("Odd Number");
}



// Q 7. Positive, Negative or Zero

let a = 5;

if (a > 0) {
    console.log("Positive Number");
}
else if (a === 0) {
    console.log("Zero");
} else {
    console.log("negative");
}


// Q 8. Greater Number

let a = 13;
let b = 3;

if (a > b ){
    console.log("A is greater than B");
}
else if (a < b ){
    console.log("B is grater than A");
}
else{
    console.log("Both are equal");
}


// Q 9. Largest of Three Numbers 

let a = 2;
let b = 4;
let c = 7;

if (a > b && a > c){
    console.log("A is largest");
}
else if (b > a && b > c){
    console.log("B is largest");
}
else{
     console.log("C is largest");
}


// Q 10. Voting Eligibility

let voter_age = 20;

if (voter_age >= 18){
    console.log("Eligible to vote");
}else{
    console.log("Not Eligible to vote");
}



// Q 11. Driving Eligibility 

let driver_age = 22;
let haslicence = true;

if (driver_age >= 18 && haslicence === true){
    console.log("Eligible to  Drive");
} else {
    console.log("Not Eligible to drive");
}


// Q 12. Number Range

let num = -50;

if (num >= 10 && num <= 100){
    console.log("Nmber is between 10 and 100");
} else{
    console.log("Number is not between 10 and 100");
}


// Q 13. Student Grade 

let percentage = 75;

if (percentage < 0 || percentage > 100){
    console.log("invalid percentage");
}
else if (percentage >= 90){
    console.log("Grade A");
}
else if (percentage >= 80){
    console.log("Grade B");
}
else if (percentage >= 70){
    console.log("Grade C");
}
else if (percentage >= 60){
    console.log("Grade D");
}
else if (percentage >= 40){
    console.log("Garde E");
} else{
    console.log("Garde F");
}


// Q 14. Student Result 

let maths = 80;
let science = 95;
let english = 65;

if (maths < 40 || science < 40 || english < 40) {
    console.log("Result: Fail");
}
else {
    let average = (maths + science + english) / 3;
    console.log("Average:", average);

    if (average >= 75) {
        console.log("Distinction");
    }
    else if (average >= 60) {
        console.log("First Division");
    }
    else if (average >= 50) {
        console.log("Second Division");
    } else {
        console.log("Pass");
    }
}


// Q 15. Electricity Bill

let unit = 250;
let bill;

if (unit <= 100) {
    bill = unit * 5;
}
else if (unit <= 200){
    bill = (100 *5 ) +((unit -100) *7);
}
else {
    bill = (100 *5 ) + (100 * 7) + ((unit -200) *10);
}
console.log("Final Bill ₹", bill);


// Q // 16. Simple Login 

let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234" ){
    console.log("Login Sucessful");
}
else {
    console.log("Invalid Username or Password");
}


// Q 17. Salary Bonus 

let salary = 30000;
let experience = 6;
let bonuspercentage;

if (experience >= 10){
    bonuspercentage = 20;
}
else if (experience >= 5){
    bonuspercentage = 10;
}
else if (experience >= 2){
    bonuspercentage = 5;
}
else{
    bonuspercentage = 0;
}

let bonus = salary * bonuspercentage /100;
let salary_after_bonus  = salary + bonus;

console.log("Salary before Bonus", salary);
console.log("Bonus", bonus);
console.log("salary after bonus", salary_after_bonus);


// Q 18. Age Category


let age = 21 ;
if(age > 0 && age <= 12){
    console.log("Child");
}else if(age > 12 && age <= 19){
    console.log("Teenager");
} else if(age > 19 && age <= 59){
    console.log("Adult");
} else {
    console.log("Senior Citizen ");
}


// Section 4 - switch-case 


//  Q 19. Day of the Week 

let day = 7;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Sutarday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}



// Q 20. Simple Calculator

let first = 20;
let second = 5;
let operator = "*"

switch(operator){
    case "+":
        console.log("Result:", (first + second));
        break;

    case "-":
         console.log("Result:", (first - second));
        break;

    case "*":
        console.log("Result:", (first * second));
        break;

    case "/":
       if (second === 0){
        console.log("can't divide by zero");
       } else {
        console.log("Result", first / second);
       }
       break;

    case "%":
       if (second === 0){
        console.log("can't divide by zero");
       } else {
        console.log("Result", first % second);
       }
       break;

    default:
        console.log("Invalid operator");

}        


// Q 21. Month Name

let month = 2 ;

switch(month){
    case 1 :
        console.log("January");
        break ;
        case 2 :
        console.log("Feburary");
        break ;
        case 3 :
        console.log("March");
        break ;
        case 4 :
        console.log("April");
        break ;
        case 5 :
        console.log("May");
        break ;
        case 6 :
        console.log("Jun");
        break ;
        case 7 :
        console.log("July");
        break ;
        case 8 :
        console.log("August");
        break ;
        case 9 :
        console.log("September");
        break ;
        case 10 :
        console.log("October");
        break ;
        case 11 :
        console.log("November");
        break ;
        case 12 :
        console.log("December");
        break ;
        default:
            console.log("Invalid Month");
}


// Q 22. Menu-Based Calculator

let choice = 2;
let first = 20;
let second = 5;

switch(choice){
    case 1:
        console.log("Addition:", (first + second));
        break;

    case 2:
         console.log("Subtraction:", (first - second));
        break;

    case 3:
        console.log("Multplication:", (first * second));
        break;

    case 4:
         console.log("Division:", (first / second));
        break;

    case 5:
        console.log("Modulus:", (first / second));
        break;
    default:
        console.log("inavlid Choice");
}


// Q 23. Traffic Signal 

let traficSignal = "yellow";

switch(traficSignal){
    case "red":
        console.log("Stop:");
        break;

    case "yellow":
         console.log("Wait..:");
        break;

    case "green":
        console.log("Go:");
        break;
    default:
        console.log("Inavlid Signal");
}


// Section 5 - Mixed Problems


// Q 24. ATM Transaction

let balance = 10000 ;
let withDrawAmount = 3000 ;
if(withDrawAmount > 0 && withDrawAmount <= balance){
    balance = balance - withDrawAmount ;
    console.log("withDrawal Successful");
    console.log("Remaining balance:", balance);
} else {
    console.log("Transaction Faild");
}


// Q 25. Movie Ticket System

let age = 21;
let numofTkt = 4;
let tktprice = 0;

if (age < 12){
    tktprice = 100;
}
else if (age < 12){
    tktprice = 100;
}
else{
    tktprice = 200;
}

let totalcost = tktprice * numofTkt;
console.log("Total Ticket Price:-", totalcost);


// Q 26. Restaurant Menu 


let choice = 2;
let quantity = 3;
let price;

switch(choice){
    case 1:
        price = 150;
        break;
    case 2:
        price = 250;
        break;
    case 3:
        price = 180;
        break;
    case 4:
        price = 120;
        break;
    default:
        console.log("Invalid Choice");
}

let total = price * quantity;
console.log("Total:-  ₹" + total);

// Q 27. Electricity Bill + Discount

let unit = 450;
let bill;

if (unit <= 100) {
    bill = unit * 5;
}
else if (unit <= 200){
    bill = (100 *5 ) +((unit -100) *7);
}
else {
    bill = (100 *5 ) + (100 * 7) + ((unit -200) *10);
}

if (bill >= 2000){
    discount = bill * 10 /100;
}
else {
    discount = 0;
}

let finalBill = bill - discount;
console.log("Units", unit);
console.log("Original Bill:- ₹", bill);
console.log("Discount:- ₹", discount);
console.log("Final Bill ₹", bill);


// Q 28. Simple ATM Menu 


let balance = 5000;
let choice = 4;
let amount = 1500;

switch (choice) {
    case 1:
        console.log("Current Balance:" + balance);
        break;
    case 2:
        balance = balance + amount;
        console.log("Amount Deposited. New Balance:", balance);
        break;
    case 3:
        if (amount <= balance) {
            balance = balance - amount;
            console.log("Withdrawal Successful.Remaining Balance", balance);
        } else {
            console.log("Insufficient Balance:");
        }
        break;

    case 4:
        console.log("Thank you for using ZULULU ATM. Have a great day");
        break;
    default:
        console.log("Invalid Choice! Please enter a number between 1 and 99.");
}


// Q 29. Number Classification

let num = 150;

if (num > 0){
    console.log("Positive");
}
else if(num < 0){
    console.log("Negative");
}
else{
    console.log("Zero");
}

// even or odd 

if (num % 2 === 0){
    console.log("Even");
}
else{
    console.log("Odd");
}

// greater, less or equal to 100

if (num > 100){
    console.log("Gretaer than 100");
}
else if(num < 100){
    console.log("Less than 100");
}
else{
    console.log("Equal to 100");
}


// Q 30. Student Result System 


let studentName = "Rahul";
let rollNum = 101;

let math = 85;
let science = 78;
let english = 92;

let totalMarks = math + science + english;
let percentage = totalMarks / 3;

let grade;

if (math < 40 || science < 40 || english < 40){
    grade = "F";
}

else if (percentage >= 90){
    grade = "A";
}
else if (percentage >= 80){
    grade = "B";
}
else if (percentage >= 70){
    grade = "C";
}
else {
    grade = "E";
}

let result;

if (math >= 40 && science >= 40 && english >= 40){
    result = "PASS";
}
else{
    result = "FAIL"
}

console.log("------------------------------------");
console.log(" STUDENT RESULT");
console.log("------------------------------------");

console.log("Name                      :", studentName);
console.log("Name                      :", rollNum);
console.log("Math                      : ", math);
console.log("Science                   : ", science);
console.log("English                   : ", english);
console.log("Total Marks               : ", totalMarks);
console.log("Percentage                : ",percentage + "%");
console.log("Grade                     : ", grade);
console.log("--------------------------------------");
console.log("Result                    : ", result);

console.log("--------------------------------------");