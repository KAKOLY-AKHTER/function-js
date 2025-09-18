/**
 * array has some duplicate elements
 * []
*/

const biryaniKhor = ['abul', 'babul', 'cabul', 'abul', 'babul', 'dabul', 'kabul', 'cabul'];
const numbers = [1, 5, 61, 5, 87, 7, 5, 81, 61];


function noDuplicate(array){
    const unique = [];
    for(const item of array){
        if(unique.includes(item) === false){
            unique.push(item);
        }
    }
    return unique;
}

const uniqueArray = noDuplicate(numbers);
console.log(uniqueArray);




function duplicate(numbers){

    let dup=[];
    for (const num of numbers) {
        if(dup.includes(num)===false){
            dup.push(num)

        }
    }
    console.log(dup);
    


}

console.log(duplicate([1,2,3,4,5,2,3,45,5,6,7,5,4,3]));
