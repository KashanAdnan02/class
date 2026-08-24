// console.log("1");

// setTimeout(() => console.log("2"), 0);

// async function a() {
//   console.log("3");
//   await b();
//   console.log("4");
// }

// async function b() {
//   console.log("5");
//   await c(); // call signature
//   console.log("6");
// }

// async function c() {
//   console.log("7");
//   await Promise.resolve();
//   console.log("8");
// }

// Promise.resolve().then(() => console.log("9"));

// a();

// console.log("10");

const checkPassword = new Promise((resolve, reject) => {
  let password = "123456";
  let userInp = prompt("Enter a password");
  if (userInp === password) {
    resolve({
        message: "correct",
        code: 200
    });
  } else {
    reject({
        message: "incorrect",
        code: 400
    });
  }
});

checkPassword
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
