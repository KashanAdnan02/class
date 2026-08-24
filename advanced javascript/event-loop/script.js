// setTimeout(function(){
//     console.log(3)
// }, 0)

// console.log(1)
// console.log(2)

// synchronous javascript -- doesnot wait for the code to be executed
// asynchronous javascript -- waits for the code to be executed

// FIFO -> First In First Out
// LIFO -> Last In First Out

// function runDemo() {
//   console.log("Synchronous: Start");

//   setTimeout(() => {
//     console.log("Macrotask: setTimeout executed");
//   }, 0);

//   Promise.resolve().then(() => {
//     console.log("Microtask: Promise executed");
//   });

//   console.log("Synchronous: End");
// }

// runDemo()

// Promise.resolve().then(() => {
//     console.log(4)
// })

// console.log(3)

// setTimeout(() => {
//     console.log(2)
// }, 0)

// console.log(1)

// console.log("Start");

// setTimeout(() => {
//   console.log("Inside Timeout");
//   Promise.resolve().then(() => {
//     console.log("Promise inside Timeout");
//   });
// }, 0);

// Promise.resolve().then(() => {
//   console.log("First Promise");
// });

// console.log("End");

// start
//end
//first promise
//promise inside timeout
//Inside Timeout

// start
//end
//first promise
//Inside Timeout
//promise inside timeout

// setTimeout(() => {
//   console.log("Timeout");
// }, 0);

// Promise.resolve()
//   .then(() => {
//     console.log("Promise 1");
//   })
//   .then(() => {
//     console.log("Promise 2");
//   });

// console.log("Main Thread");

// console.log("1");

// setTimeout(() => {
//   console.log("2");
// }, 0);

// async function test() {
//   console.log("3");
//   await Promise.resolve();
//   console.log("4");
// }

// test();

// Promise.resolve().then(() => {
//     console.log("5");
// });

// console.log("6");

// async function foo() {
//   console.log("1");
//   await null;
//   console.log("2");
//   await null;
//   console.log("3");
// }

// console.log("4");
// foo();
// console.log("5");
// 45123
// 41235

///

// async function run() {
//   console.log("A");
//   Promise.resolve().then(() => console.log("B"));
//   await Promise.resolve();
//   console.log("C");
// }

// run();
// console.log("D");

// // "ADBC" //
// // ABDC

// async function f() {
//   console.log("A");
//   await Promise.resolve();
//   console.log("B");
// }

// console.log("C");
// f();
// Promise.resolve().then(() => console.log("D"));
// console.log("E");

// CADEB
// CAEDB

// async function f() {
//   console.log("A");
//   await Promise.resolve();
//   console.log("B");
// }

// console.log("C");
// f();
// Promise.resolve().then(() => console.log("D"));
// console.log("E");
// // ACEDB
// // CAEBD

// console.log("A");

// async function test() {
//   console.log("B");
//   await Promise.resolve().then(() => console.log("C"));
//   console.log("D");
// }

// test();

// Promise.resolve().then(() => console.log("E"));

// console.log("F");
// // ABDCFE

// async function run() {
//   console.log("1");

//   setTimeout(() => console.log("2"), 0);

//   await Promise.resolve();

//   console.log("3");

//   setTimeout(() => console.log("4"), 0);
// }

// console.log("5");
// run();
// console.log("6");

console.log("A");

async function demo() {
  console.log("B");
  await Promise.resolve();
  console.log("C");
}
async function demo2() {
  console.log("D");
  await Promise.resolve();
  console.log("E");
}

demo();
demo2();

console.log("F");

// ABDCEF