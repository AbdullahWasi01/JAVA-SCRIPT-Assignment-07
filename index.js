
// Q-1

// let cars = ["Corolla", "Civic", [] , "Mehran" ]

// ----------------------------------


// Q-2

// let array = [ [0, 1, 2, 3 ], [1,0,1,2,], [2,1,0,1]]
// console.log(array);

// ---------------------------------------

// Q-3

// for ( i=1; i < 11; i++  ) {
//     document.write([i] + "<br>")
// }

// -----------------------------------------

// Q-4

// let tableNumber = +prompt("Enter which Number Table you want?")
// let tableLength = +prompt("Enter Table Length")

// for ( i=1; i <= tableLength; i++) {
//     document.write(tableNumber + "x" + [i] + "=" + tableNumber * i  + "<br>")
// }


// ------------------------------------------

// // Q-5

// let fruits = ["apple", "banana", "mango", "orange", "stawberry"]

// for ( i=0; i < fruits.length; i++ ) {
// document.write( fruits[i] + "<br>")
// }

// ---------------------------------------------


// Q-6

// Counting
// for (i=1; i <= 15; i++ ) {
// document.write( i + "," )
// }

// Reverse Counting
// for (i=10; i >= 0 ; i--) {
// document.write( i  + ",")
// }

// Even
// for ( i=0; i<=20 ;i+=2 ) {
//     document.write( i + ",")
// }

// Odd
// for ( i=1; i<=20; i+=2) {
//     document.write(i + ",")
// }

// // Series
// for (i=2; i<=20; i+=2 ){
//     document.write(i + "k" + ",")
// }


// ------------------------------------------

// Q-7

// let array = ["cake", "apple pie", "cookie", "chips", "patties"]


// userInput = prompt("Welcome to ABC Bakery, What do you want to order sir/ma'am").toLocaleLowerCase()

// let found= false;

// for (let i=0; i < array.length; i++ ) {
//     if (userInput === array [i]) {
//     alert(userInput + " is available at index " + i)    
//       found = true 
//     break
//     }
//     } 

//   if (!found ) {
//     alert("Sorry " + userInput + " is not available in our bakery")
//   }

// ------------------------------------------------------------------------

// Q-8

// let array = [24,53,78,91,12]

// document.write("array item is " + array )

// let largest = array[0];


// for ( let i=0; i < array.length; i++) {
//     if (array [i] > largest) {
//         largest = array[i]
//     }
// }
//  document.write("the largest number is " + largest)

// --------------------------------------------------------------------------

// Q-9

// let array = [24,53,78,91,12]

// document.write("array item is " + array + "<br>")

// let smallest = array[0]

// for (i=0; i < array.length; i++){
//     if (array [i] < smallest) {
//         smallest= array[i]
//     }
// }
// document.write("The smallest array is " + smallest)

// -------------------------------------------------------------------------


// Q-10

// for (let i=1; i <= 100; i++) {
// if ( i % 5 == 0) {
//     document.write(i + ",")
// }    
// }





















// if (userInput === "cake") {
//     alert("Cake is available at index 0")
// } else if (userInput == "apple pie") {
//     alert("apple pie is available at indez 1")
// } else if (userInput == "cookie") {
//     alert("cookie is available at index 2")
// } else if (userInput == "chips") {
// alert("chips is availble at index 3")    
// } else if (userInput == "patties") {
//     alert("patties is available at index 4")
// } else { "we are soory " + userInput + " is not available in our bakery"}