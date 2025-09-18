//task-1
/*
function totalFine( fare ) {
    if(typeof fare != "number" || fare <= 0 ){
        return "Invalid"

    }
    
    let fine = fare + fare * (20/100) + 30;
    return fine;



}
console.log(totalFine(200 ));

*/



//task-2

/*

function  onlyCharacter( str ) {
    if(typeof str != "string"){
        return "Invalid"
    }

    let removeSpace=str.split(" ").join("");
    let upperCase=removeSpace.toUpperCase();
    return upperCase;
 

    
}
console.log(onlyCharacter(true));
*/



// task-3



/*
function  bestTeam( player1, player2 ) {
    if(typeof player1 != "object" || typeof player2 != "object"){
        return "Invalid"

    }

    if(player1.foul +player1.cardY + player1.cardR < player2.foul + player2.cardY + player2.cardR){
        return player1.name;

    }
    else if(player1.foul +player1.cardY + player1.cardR == player2.foul + player2.cardY + player2.cardR){
        return "Tie"

    }
    else{
        return player2.name;
    }

        
}
console.log(bestTeam(
  { name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France"
));
*/



//task-4

function  isSame(arr1 , arr2 ) {
    if(!Array.isArray(arr1) ==true || !Array.isArray(arr2) == true ){
        return "Invalid"
    }

    if(arr1.length == arr2.length && arr1.value == arr2.value  ){
        return true;
    }
    else{
        return false;
    }


}
console.log(isSame([34 , 5 ,7 ,9 ] [ 34 , 5 , 7 ]));



//task-5
/*
function  resultReport( marks ) {
    if(!Array.isArray(marks)== true){
        return "Invalid"

    }
    let sum=0;
    let pass=0;
    let fail=0;
    for (const mark of marks) {
        if(mark>=40){
            pass++ 
        }
        else{
            fail++
        }

        sum=sum+mark;
    }

    let finalScore=Math.round(sum/(pass+fail));
    
    
    
    let studentsMark={
        finalScore :finalScore,
        pass: pass,
        fail:fail,
    }
    return studentsMark;

          
}
console.log(resultReport(100));

*/