
/**
 * function takes an array as parameter
 * give me the average of the odd numbers in the array
*/

/**
 * 1. put odd numbers in an array
*/
/*

function oddAverage(numbers) {
    const odds = [];
    for (const number of numbers) {
        if (number % 2 === 1) {
            // console.log(number);
            odds.push(number);
        }
    }
    // odds is the array that contains only the odd numbers 
    // console.log(odds)
    let sum = 0;
    for (const number of odds) {
        sum = sum + number;
    }
    const count = odds.length;
    console.log(sum, count);
    const avg = sum / count;
    return avg;
}

const numbers = [42, 13, 58, 65, 81, 96, 7];
const avg = oddAverage(numbers);
console.log('average of the odd numbers is: ', avg);


*/
/*
function odd(numbers){
        let sum=0;
        let count=0;

    for (const num of numbers) {
        if(num%2===1){
            sum=sum+num;
            count++
            
        }
    }

  let avg=sum/count;
  return avg;


}
console.log(odd([1,2,3,4,5,6,7,8,9]));

*/
function oddberkorbo(numbers){

       let sum=0;
      let count=0;


    for (const num of numbers) {
        if(num%2 === 0){
            sum = sum + num;
            count++;
        }
        
    }

    let avg = sum / count;
    return avg;



}

console.log(oddberkorbo([5,4,4,3,2,5,7,8,5,5,4,4,4]));
