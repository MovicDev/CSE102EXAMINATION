
// Five common array manipulation methods in JavaScript
// 1. push() -  This is use to adds elements to the end
let array_1 = [1, 2];
array_1.push(3); 
console.log(array_1);
//2. pop() -This is use to removes the last element
let array_2 = [1, 2, 3];
let last = array_2.pop();
console.log(array_2);
// 3. shift() - This is use to removes the first element
let array_3 = [1, 2, 3];
let first = array_3.shift();
console.log(array_3);
// 4. unshift() - This is use to adds elements to the beginning
let array_4 = [2, 3];
let beginning =array_4.unshift(1);
console.log(array_4);
// 5. splice() - This can be use to add and removes elements at a specific array
let array_5 = [1, 2, 3, 4];
let addRemoves = array_5.splice(1, 2, 9, 8);
console.log(array_5);
 
