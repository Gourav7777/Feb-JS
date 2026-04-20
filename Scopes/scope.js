// var a = 10;
// let b = 20;
// const c = 30;

// if (true) {
//   var a = 50;
//   console.log(a); // 50

//   let b = 70;
//   console.log(b); // 70
//   console.log(c);
// }

// {
//   let b = 90;
//   console.log(a);
//   console.log(b);
//   console.log(c);
// }

// console.log(b);


// console.log(a);


// function abc(){

//     // console.log(a);

//     {

//         let a=10
        
//         console.log(a);
//     }



    
// }


// abc()

// console.log(a);




// function abc(){

//     var a = 10

//     function def(){
//         console.log(a);
        
//     }
//     def()
// }

// abc()



function abc(){

    var a = 10

    //   return def
   return function def(){
        console.log(a);
        
    }
    // return def
}

let returnedValue = abc()
returnedValue()

//   console.log(returnedValue());
  