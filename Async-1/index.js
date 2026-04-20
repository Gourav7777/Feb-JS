// setTimeout(()=>{

//     console.log("Hello i am timer");

// },5000)

// let id = setInterval(()=>{

//       console.log("running continuously");

// }, 1000)

// setTimeout(()=>{

//     clearInterval(id)
// },5000)

// console.log(1);

// console.log(2);

// console.log(3);

// console.log("start");

// setTimeout(() => {
//   console.log("Hello i am timer 1");
// }, 0.2);

// // setTimeout(() => {
// //   console.log("Hello i am timer 2");
// // }, 2000);

// console.log("end");

function boilWater(fn) {
  console.log("Water starts boiling...");

  setTimeout(() => {
    console.log("Hotwater is ready");

    fn("hotwater");
  }, 5000);
}

function prepareTea(hotwater, fn) {
  console.log("I got ", hotwater, "inside prepare tea");

  console.log("Tea started preparing added all ingredients");

  setTimeout(() => {
    console.log("Tea is prepared");

    fn("tea");
  }, 6000);
}

function serveTea(tea) {
  console.log("i got", tea);

  setTimeout(() => {
    console.log("Tea is served enjoy 🥂");
  }, 2000);
}

boilWater(function (hotwater) {
  prepareTea(hotwater, function (tea) {
    serveTea(tea);
  });
});
