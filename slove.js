



// # Simple function Related Practice Tasks

// ### Task-1  
// Take four parameters. Multiply the four numbers and then return the result 

// ---

/*
function malti(a,b,c,d){

    return a*b*c*d
}
console.log(malti(2,2,2,2));


*/

// ### Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

// ---

/*
function num(a){
    if(a%2===1){
        return a*2
    }
    else{
        return a/2;
    }


}
console.log(num(10));

*/
// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// ---
/*

function avg(str){
    const size = str.length;
    console.log(size);
sum=0;
for (const num of str) {
    sum=sum+num;
}
   let avg=sum/size; 
   return avg;

}
console.log(avg([1,2,3,4,5]));

*/


// ### Task-4  
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.
// --

/*
function num(binary){
  
    let count = 0;
    for (const bin of binary) {
   

        if(bin === '0'){ 
            count++

        }
    }

     return count;
}
console.log(num('01010100'));


*/
// ### Task-5 
// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return `Even`. If odd return `Odd`
/*
function num(a){
    if(a%2===0){
       return('even');
    
    }

      else{
           return('odd');
            
        }

}
num(20);
*/


// # js-problems-part1-practice-tasks

// ### Task-1: 
// Write a function to convert temperature from Celsius to Fahrenheit.
/*
function celsiusToFahrenheit(celsius) {
    let fahrenheit = (celsius * 9/5) + 32;
    return fahrenheit;
}


console.log(celsiusToFahrenheit(0));     
console.log(celsiusToFahrenheit(100));   
console.log(celsiusToFahrenheit(25));   

*/


// ### Task-2: 
// You are given an array of numbers. Count how many times the a number is repeated in the array. 
// sample-input: 
// find: 5

// output: 2

// <br/>

// sample-input: 

// numbers = [5,6,11,12,98, 5]

// find: 25

// output: 0
/*
let numbers =[5,6,11,12,98,5];

function repeated(nums){
    let count=0;
    for (const num of nums) {
        if(num===11){
            count++
        }
        
    }
return count;
}
console.log(repeated(numbers));

*/


// ----
// ### Task-3: 
// Write a function to count the number of vowels in a string.
/*
let string='amitumi';
let vowel='aeiou';
function vowelsCount(words){
    let count=0;
    for (const letter of words) {
        // console.log(letter);
        if(vowel.includes(letter)){
            count++
        }
        
    }
    return count;

}
console.log(vowelsCount(string));
*/





// ---
// ### Task-4: 
// Write a function to find the longest word in a given string.

// sample-input: 
// I am learning Programming to become a programmer

// sample-output: Programming
/*
let longest= 'I am learning Programming to become a programmer';

function longestword(words){
    let longWord='';

    let array=words.split(" ");
    // console.log(array);
    for (const word of array) {
        // console.log(word);
        if(word.length>longWord.length){
            longWord=word;
        }
        
        
    }

return longWord;

}
    
console.log(longestword(longest));




*/




// ### Task-5: 
// Generate a random number between 10 to 20.
/*

let myRandomNumber = Math.floor(Math.random() * (20-10) + 10 );
console.log(myRandomNumber);




*/

// # js-problems-part2-practice-tasks

// ### Task -1: 
// Find the lowest number in the array below.
// <br>

/*
const heights2 = [167, 190, 120, 165, 137];

function minNum(nums){
    let min = nums[0];

 for (const num of nums) {
    // console.log(num);
    
    if(num<=min){
      min=num
    }
    
 }
 return min;
}
console.log( minNum(heights2));

*/
// ---

// ### Task -2: 
// Find the friend with the smallest name.
// <br>




const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
function array(smallest){
let smallestWord=smallest[0];
    for (const word of smallest) {
        if(word.length<smallestWord.length){
            smallestWord = word;

        }
        
    }
return smallestWord;
}

console.log(array(heights2));








// ### Task-3: 

// Your task is to calculate the `total budget` required to buy electronics:

//         laptop = 35000 tk
//         tablet = 15000 tk
//         mobile = 20000 tk

// Write a JavaScript function named `calculateElectronicsBudget` that takes in the number of `laptop, tablets, and mobile` and returns the `total money required`.
/*
function calculateElectronicsBudget(laptopQty, tabletQty, mobileQty) {
    const laptopPrice = 35000;
    const tabletPrice = 15000;
    const mobilePrice = 20000;

    const total =
        (laptopQty * laptopPrice) +
        (tabletQty * tabletPrice) +
        (mobileQty * mobilePrice);

    return total;
}

console.log(calculateElectronicsBudget(2,5,6));

*/



// ---
// ### Task-4: 

// You are `given an array of phone objects`, each containing information about the `model, brand, and price`. Your task is to write a JavaScript function named `findAveragePhonePrice` that takes this `array as input` and returns the `average price of phone`.

// **Input**

//

/*

        const phones = [
            { model: "PhoneA", brand: "Iphone", price: 95000 },
            { model: "PhoneB", brand: "Samsung", price: 40000 },
            { model: "PhoneC", brand: "Oppo", price: 26000 },
            { model: "PhoneD", brand: "Nokia", price: 35000 },
            { model: "PhoneE", brand: "Iphone", price: 105000 },
            { model: "PhoneF", brand: "HTC", price: 48000 },
        ];

function arrayOfObject(objects){
    let sum=0;
    let count=0;
    for (const phone of objects) {
        // console.log(phone);
        if(phone.price){
            sum=sum+phone.price;
            count++

        }
       
        
    }
    let avg=sum/count;
    return avg;

}

console.log(arrayOfObject(phones));


*/
// ### Task -5: (Hard)
// For each employee their current salary is calculated by multiplying yearly increment with experience then adding the result to the starting salary. Now calculate is the total salary has to be provided by the company in a month.
// ```

/*
 const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ];

        function salary(takas){

            let sum=0;
            

            for (const taka of takas) {
                
           const currentSalary=(taka.experience*taka.increment) + taka.starting
                 sum=sum+currentSalary;


            }

            return sum;

        }
console.log(salary(employees));

*/


/*const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
let rev=[];
for (const col of colors) {
//    console.log(col);
rev.unshift(col)

}
console.log(rev);

*/

/*
const numbers = [12, 98, 5, 41, 23, 78, 46];
let rev=[];
for (const num of numbers) {
    if(num%2===0){
       rev.push(num)
        
    }
  
}
  console.log(rev);*/

//   ### Task 5

// Copy the given array into another array so that changing the copy does not affect the original.Change the first element of the copied array to 99.


// Input: [1, 2, 3]

// Expected Output:

// Original: [1, 2, 3]
// Copy: [99, 2, 3]

/*
let input=[1,2,3];
let result=[...input];
result[0]=99;
console.log(result);

*/


// ### Task 6
// Given an array of student objects, print each student’s name and marks.

// ```
// [
//   { name: "John", marks: 85 },
//   { name: "Alice", marks: 90 }
// ]
// ```

// # Expected ooutput: 
// ```
// John scored 85
// Alice scored 90
// ```


/*
let array=[
   { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
];

console.log(array[0].name + " scored " + array[0].marks);
console.log(array[1].name + " scored " + array[1].marks);

*/










// ### Task 7
// Given a 2D array, update the value at second row first item to 99 and print the updated array.

// input: 
// ```
// [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]
// ```

// Expected Array: 
// ```
// [
//   [1, 2],
//   [99, 4],
//   [5, 6]
// ]
// ```


/*
let num=  [
  [1, 2],
  [3, 4],
  [5, 6]
];


num[1][0] = 99;
console.log(num);
*/








// # Simple function Related Practice Tasks

// ### Task-1  
// Take four parameters. Multiply the four numbers and then return the result 

// ---

/*
function malti(a,b,c,d){

    return a*b*c*d
}
console.log(malti(2,2,2,2));


*/

// ### Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

// ---

/*
function num(a){
    if(a%2===1){
        return a*2
    }
    else{
        return a/2;
    }


}
console.log(num(10));

*/
// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

// ---

/*
function avg(str){
    const size = str.length;
    console.log(size);
sum=0;
for (const num of str) {
    sum=sum+num;
}
   let avg=sum/size; 
   return avg;

}
console.log(avg([1,2,3,4,5]));

*/




// ### Task-5 
// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return `Even`. If odd return `Odd`
/*
function num(a){
    if(a%2===0){
        console.log('even');
    
    }

      else{
            console.log('odd');
            
        }

}
num(20);
*/