// // What is setInterval
// // Web Api
// // setTimeout(() =>{
// //     console.log("Hello")
// // }, 5000)

// // har 1 second bad interval chalega

// // 60s bad chalega
// // 60s => 1mni
// // setTimeout(() => {
// //   console.log(sec);
// //   min += 1;
// //   console.log("minute: " + min);
// //   clearInterval(interval); // Stop the Set Interval
// // }, 10000);
// let sec = 0;
// let min = 0;
// let hour = 0;
// let day = 0;
// function showSeconds() {
//   setInterval(() => {
//     sec += 1;
//     console.log(sec + "Second");
//   }, 1000);
// }

// showSeconds();

// function showMinutes() {
//   setInterval(() => {
//     min += 1;
//     sec = 0;
//     console.log(min + "Minute");
//   }, 2500);
// }

// showMinutes();

// function showHours() {
//   setInterval(() => {
//     hour += 1;
//     min = 0;
//     console.log(hour + "Hour");
//   }, 150000);
// }

let products = [
  {
    title: "product 1",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
  {
    title: "product 2",
    description: "this is a product",
    price: "1000",
  },
];

let showData = document.getElementById("showData");

products.map((item, index) => {
  // console.log(item);

  
  showData.innerHTML += `
  <div>
  <h1> ${item.title}</h1>
  <p>${item.description}</p>
  <h3> ${item.price}</h3>
  <button onclick="addToCart(${index})">Add </button>
  </div>
`;
});


function addToCart(index) {
  console.log();
   localStorage.setItem("carts", JSON.stringify(products[index]))
}