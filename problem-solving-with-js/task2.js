/*

function sumOfArray(arr) {
  let sum = 0;
  if (Array.isArray(arr) == false) {
    return "Invalid";
  }

  for (let num of arr) {
    if (typeof num !== "number") {
      return "Invalid";
    }
    sum = sum + num;
  }

  return sum;
}
let result = sumOfArray([3, 5, "eksho", 3]);
console.log(result);
*/

/*

function sumOfArray(array){
  if(Array.isArray(array) !== true){
    return "invalid"
  }
  
  let sum=0;
 for (const num of array) {
  if(typeof num !=='number'){
    return 'invalid'

  }

    sum=sum+num;
  }
  
  return sum;
}

console.log(sumOfArray([1,2,3]));
*/




function string(str){

  if(typeof str == "number" ||  Array.isArray(str) == true ){
    return "invalid"

  }
    let count=0;
  for (const letter of str) {

    if(letter==='a' || letter ==='e' || letter ==="i"|| letter==="o" || letter==='u'){
      count++

    }
    
  }
  return count;

}
console.log(string('ami'));



