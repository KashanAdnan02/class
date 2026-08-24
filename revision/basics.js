// Variable Types
// var, let, const

// What is the scope of var?
// Global Variable / Function Scoped Variable

// What is the scope of let?
// Blocked Scope

// What is the scope of const?
// Blocked Scope
// and it cannot be changed
// {
//   // console.log(a)
//   const a = 10;
//   a = 6;
//   console.log(a);
// }
// =

// conditional operator
// 1) <= less than equals to
// 2) >= greater than equals to
// 3) == double equals to
// 4) === tripple equals to
// 5) < less than
// 6) > greater han
// 7) != not equals to

// // if statement
// let num1 = 12;
// let num2 = 10;
// // true
// if (num1 == num2) {
//   console.log("same");
// }else{
//     console.log("not same")
// }

// true false
// if(8 === 9){
// console.log("correct")
// }

// if(12 !== "12"){
//     console.log(true);
// }else{
//     console.log(false)
// }

// for (var i = 0; i < 9; i++) {
//   console.log(i);
// }

// var i = 0;
// while (i < 9) {
//   console.log(i);
//   i++;
// }

// function greet(name){
//     console.log("Hello " + name)
// }

// greet("Kashan")

// 4 pillar javascript

// Addition
// Arthemetic Operators
// let num = 2 + 2
// let num = 10 - 2
// let num = 10 * 2
// let num = 10 / 2
// let num = 7 % 2
// let num = 2 ** 4

// let num = 2239;
// num++ // post increment
// num-- / post decrement

// --num // pre decrement
// ++num // pre increment

// console.log(++num);
// console.log(num)

// Concatenation
// console.log(3 + "9")
// error
// concatenate
// 12
// 39

// console.log("Hi" + "There")

// let a = 2

// a **= "6"

// console.log(a)

// 196

// console.log(2 - "19");

// let a = 9
// let b = 10

// console.log(a - b)

// let a1 = 9
// a1 -= 10
// console.log(a1)
//
// console.log(
//   ++num + --num - ++num - num-- - num++ - num++ + ++num + num + num++ - num--,
// );
// 10   +   9   -   10  -  10 -     9  - 10 +     12 + 12 + 12 - 13 = 3

// let num = 2;
// console.log(num++ - num++ - num);

// let num = 8;
// console.log(++num - num++ + ++num - ++num + --num - num-- + num++ + num + num++ + num + --num + --num - ++num - num-- + num++);

// //             9  -   9   +   11  - 12    +   11  -   11  +   10  +  11 +   11  +  12  +   11   + 10  - 11 - 11 +10

// let n = 1;
// //           1  +  3  +  3  +  3  +  3  +  3  + 3 + 2 + 2
// console.log(n++ + ++n + n++ + --n + n-- + ++n + n + --n + n++);

// console.log(n);

// for(var i = "on"; i === "on"){
//     console.log(i)
// }
// var game = "start"
// while(game == "start"){
//     console.log("Running")
// }

// game = "end"

// function calculate(a, lk) {
//   console.log(a);
//   console.log(lk);
//   var num1 = 9;
//   var num2 = 10;
//   var num3 = 8;

//   var num4 = num1 + num2;
//   var num5 = num4 / num3;

//   console.log(num5);
// }

// calculate("Hello", "Ayaan");

// console.log("2" + "2")

// let now = new Date()

// let date = now.getDate()
// console.log(date)

// array.push("Hello");
// array.unshift("Hello");
// array.shift();
// array.pop()

// let arr_copy = array.slice(0, 3)
// console.log(arr_copy)
// console.log(array);

// array.splice(1, "hello")

// console.log(array)
// let array = ["123", "345", "678"];

// // console.log(array.join("-"));

// console.log(array.at(1))

// let user = {
//   name: "Kashan",
//   age: 12,
//   email: "fulls@gmail.com",
//   phone: 123238723,
//   getUser: function() {
//     return this.name;
//   },
// };

// let output = user.getUser();
// console.log(output);
// // console.log(obj["name"])
