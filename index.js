
/*
function feetToInch(inch){
    const feet=inch/12;
    const feetNumber= parseInt(feet);
    const feetRemaining=inch%12;
    const result=feetNumber + " feet " + feetRemaining + " inch "
 
return result;
}
console.log(feetToInch(30));



const num=[1,2,3,4,1,23,5,2,4];
function noDup(array){
    // console.log(array);
    let uniq=[];
for (const element of array) {
    if(uniq.includes(element)===false){
        uniq.push(element)
    }
    
}
   return uniq; 
}

console.log(noDup(num));



console.log(Math.abs(5-10));
console.log(Math.abs(50-10));
console.log(Math.abs(3-10));


console.log(Math.round(2.5));
console.log(Math.round(4.7));
console.log(Math.round(10.4));


console.log(Math.ceil(2.5));
console.log(Math.ceil(4.7));
console.log(Math.ceil(10.4));



console.log(Math.floor(2.5));
console.log(Math.floor(4.7));
console.log(Math.floor(10.4));



console.log(Math.round(Math.random()*9));



const datee=new Date('2025-8-20');
console.log(datee.getMonth());
console.log(datee.getDay());


const specific=new Date(2050,2,20);
console.log(specific);
specific.setMonth(7);
console.log(specific.toLocaleDateString('en-GB'));

// UNIX EPOC

let a=3;
let b=6;
let tem=a;
a = b;
b = tem;
console.log(a,b);





let x=5;
let y=7;

[x,y] = [y,x];
console.log(x,y);

*/


/*

function getMax(num1,num2){

    if(num1>num2){
        return num1;

    }
    else{
        return num2;
    }
}
console.log(getMax(20,30));

*/


/*
const jim=20;
const sami=30;
const ami=50;
if(jim>ami && jim>sami){
    console.log('jim');
    
}
else if(sami>ami && sami>jim){
    console.log('sami');
    

}
else{
    console.log('ami');
    
}*/

/*
const height=[2,4,6,7,8,9,76,43,89];
function max(nums){

      let bigNum=nums[0];
    for (const num of nums) {
        if(num > bigNum){
            bigNum=num

        }
        
    }
    return bigNum;

}
console.log(max(height));
*/

/*
let roll=[5,3,4,7,8];

function min(res){
    let minNum=roll[0];
    for (const num of res) {
        if(num<minNum){
            minNum=num;
        }
        
    }
return minNum;
}
console.log(min(roll));
*/

// 21-3 Use add and multiplication to calculate wood requirements


// 21-4 Find the cheapest phone from an array of phone objects


/*
let phons=[
    {name:'ipon' , price:2000, color:'black'},
    {name:'samsang', price:2500, color:'black'},
    {name:'xoma' , price:20500, color:'black'},
    {name:'walton' , price:205500, color:'black'}
]

function array(phns){
let res = phns[0];
    for (const phn of phns) {
        if(phn.price < res.price){
            res = phn;

        }
        
    }
return res.price;

}

console.log(array(phons));
*/



// 21-6 (advanced) Multi-layer discount price calculation

/*
function discount(qty){
    if(qty<=100){
        return qty*100
    }

    else if(qty<=200){
        return qty*90;

    }

    else{
        return qty*70
    }


}

console.log(discount(200));
*/



// 21-6 (advanced) Multi-layer discount price calculation ??????????


// 21-7 Simple calculator to call function inside a function

/*
function add(num1, num2){
    return num1 + num2
}
function sub(num1, num2){
    return num1 - num2
}
function multy(num1, num2){
    return num1 * num2
}
function divide(num1, num2){
    return num1 / num2
}
 
function calculate(a,b,oparetion){
    if(oparetion==='add'){
        return add(a,b)
    }

    else if(oparetion==='sub'){
        return sub(a,b)
    }
 else if(oparetion==='multy'){
        return multy(a,b)
    }
    else if(oparetion==='divide'){
        return divide(a,b)
    }
    else{
        return 'allowed'
    }

}
 
console.log(calculate(10,5,'add'));
*/


/*
function array(res){
    if(Array.isArray(res)  === false){
        return 'provide array'
    }

    else{
  return 'tik tak'
    }
  
    
}
 console.log(array([4,6,7]));
*/

 
/*
const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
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
  console.log(rev);
  */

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

console.log(array[0].name + " score " + array[0].marks);
console.log(array[1].name + " score " + array[1].marks);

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