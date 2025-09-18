/*
function validProposal(person1, person2) {
  if (typeof person1 !== "object" || typeof person2 !== "object") {
    return "Invalid";
  }

  if (person1.gender == person2.gender) {
    // You have to write your code here
    return false;
  } else if (Math.abs(person1.age - person2.age) > 7) {
    return false;
  } else return true;
}
console.log(validProposal(1, { name: "bjoy", gender: "male", age: 32 }));
*/



function validProposal(person1, person2) {
  if (typeof person1 != 'object' || typeof person2 != 'object') {
    return "invalid"

  }

  if (person1.gender == person2.gender || Math.abs(person1.age - person2.age) >= 7) {
    return false;
  }
  else {
    return true;
  }

}
console.log(validProposal(
  { name: "kakoly", gender: "female", age: 24 },
  "ami"

));



















































/*
function willSuccessful(array){
  if(Array.isArray(array) != true){
    return "invalid"
  }
  let passCount=0;
  let failCount=0;

  for (const mark of array) {
    if(mark >=50){
      passCount++
     
    }
    else{
      failCount++

    }
    
  }
return passCount > failCount

}
console.log(willSuccessful("100"));
*/