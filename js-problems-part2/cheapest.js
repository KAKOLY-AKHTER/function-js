const phones = [
    { name: 'Samsung', price: 20000, camera: '12mp', color: 'black' },
    { name: 'xoami', price: 18000, camera: '12mp', color: 'black' },
    { name: 'Oppo', price: 30000, camera: '12mp', color: 'black' },
    { name: 'Iphone', price: 100000, camera: '12mp', color: 'black' },
    { name: 'Walton', price: 31000, camera: '12mp', color: 'black' },
    { name: 'HTC', price: 27000, camera: '12mp', color: 'black' },
]


function chep(res){

  let max=res[0];
for (const item of res) {
    // console.log(item);
    if(item.price > max.price ){
      max = item;

    }
    
    
}


return max;

}
console.log(chep(phones));












// function getCheapestPhone(phones){
//     let min = phones[0];
//     for(const phone of phones){
//         if(phone.price < min.price){
//             min = phone
//         }
//     }
//     return min;
// }

// const cheap = getCheapestPhone(phones);
// console.log('Cheapest phone is: ', cheap);