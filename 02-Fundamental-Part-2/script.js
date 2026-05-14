// function foodprocesser(apples, oranges){

//     const juice = `We use ${apples} apples and ${oranges} oranges`;
//     return juice;
// }

const appleJuice = foodprocesser(2,0);
console.log(appleJuice);

const appleOrangeJuice = foodprocesser(8, 6);
console.log(appleOrangeJuice);


// Function Decleration

function calcAge(birthYear){
return 2026 - birthYear;
}

const myAge = calcAge(2001);
console.log(myAge);

//Function Expression 
const calcAge2 = function(birthYear){   // The function without name is known as anonymus function.
    return 2029 - birthYear;
}

const myAge2 = calcAge2(2001);
console.log(myAge2)



//Arrows Functions
// const calcAge3  = birthYear => 2026 - birthYear;
// let myAge3 = calcAge3(2003);
// console.log(calcAge3);


//Example to calculate yearsUntilRetirement
//  const yearsUntilRetirement = (birthYear , firstname)=>{
//     const age = 2026-birthYear;
//     const retirement = 65 - age;
//     return retirement;
//  }

//  const yearsLeft = yearsUntilRetirement(2001 , "Aqsa");
//  console.log(yearsLeft);


 //Calling Functions inside another functions.

function fruitCutPieces(fruit){
    return fruit * 4;

}

function foodprocesser(apples, oranges){

    const applePieces = fruitCutPieces(apples);
    const orangePieces = fruitCutPieces(oranges);

    const juice = `We use ${applePieces} pieces of apple and ${orangePieces} pieces of orange`;
    return juice;
}

console.log(foodprocesser(6 , 7));



//Reviewing the Functions

 function calcAge11(birthYear){
    return 2026 - birthYear;
 }

const yearsUntilRetirement = (birthYear , firstname)=>{
    const age = calcAge11(birthYear);
    const retirement = 65 - age;
    if(retirement > 0){
        console.log(`${firstname} retires in ${retirement} years. 🎉`);
         return retirement;
    }else{
          console.log(`${firstname} retires in ${retirement} years.`);
         return -1;
    }
   

 }

 const yearsLeft = yearsUntilRetirement(2001 , "Aqsa");
 console.log(yearsLeft);


console.log(yearsUntilRetirement(1998 , "Usman"));


//Challenge QUestion

const calcAverage = (a , b, c)=> (a + b + c)/3;
console.log(calcAverage(3,4,5));

// Test 1

let scoreDolphins = calcAverage(44, 23, 71);
let scoreKoalas = calcAverage(65 , 54 , 49);
console.log(scoreDolphins , scoreKoalas);

const  checkWinner = function(avgDolphins , avgKoalas){
if(avgDolphins >= 2 * avgKoalas){
console.log(`Dolphins win 🏆 (${avgDolphins} vs. ${avgKoalas})`);
}else if(avgKoalas >= 2 * avgDolphins){
    console.log(`Khoalas win 🏆 (${avgKoalas} vs. ${avgDolphins})`);
}else{
    console.log("no team wins---")
}

}
checkWinner(scoreDolphins , scoreKoalas);
checkWinner(576 , 111)
//Test 2
scoreDolphins = calcAverage(85, 54, 41);
scoreKoalas = calcAverage(23 , 34, 27);
console.log(scoreDolphins , scoreKoalas);
checkWinner(scoreDolphins , scoreKoalas);
