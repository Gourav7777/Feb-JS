// function boilWater() {
//   console.log("Water starts boiling");

//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       res("hotwater");
//       console.log("hotwater is ready sending it....");
//     }, 5000);
//   });
// }

// function abc(){

// }

// console.log(abc());

// function def(){

// }

// console.log(new def());

console.log("start");

function abc() {
  return new Promise((res, rej) => {
    // setTimeout(() => {
      res("hello promise");
    // }, 5000);
  });
}

async function handlePromise() {
  let hotwater = await abc();


  let data2 = await preparetea(hotwater)
  console.log(data);
}

handlePromise();

console.log("end");
