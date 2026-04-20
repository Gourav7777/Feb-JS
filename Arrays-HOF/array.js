

// let arr = [1, true, "hello", 20 , ]

// console.log("Array", arr);

// console.log("Array", arr);

// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);


// for(let i=0; i<arr.length; i++){

//     console.log(arr[i]);
    
// }


// for(let i of arr){

//     console.log(i);
    
// }


// 2-D array 


//  let arr = [
//      [1,2,3],
//      [4,5,6],
//      [7,8]
//  ]


//  console.log(arr[0][1]);


// for(let i=0; i<arr.length; i++){

//     for(let j=0; j<arr[i].length; j++){
//         console.log(arr[i][j]);
        
//     }
    
// }
 

// sum of an array

// let arr = [10,20,30,40]

// let sum = 0


//   for(let el of arr){

//     sum = sum +el
//   }

//   console.log(sum);



// let arr = [10,20,30,40]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.push(50,60)


//   let arr = [10,20,30,40]

//   console.log(arr, "Before operation");
  
//   let returnedValue1 = arr.pop()
  


//  let arr = [10,20,30,40]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.shift()


// let arr = [10,20,30,40]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.unshift(50,60)
  
  

// let arr = [10,20,30,40]
// let arr2 = [70,80, "hello"]

// let arr3 = [1,2,3]
//   console.log(arr, "Before operation");


//  let arr = [10,20,30,40]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.splice(1, 0, "hi")
  
//  let arr = [10,20,30,40,60,70,80]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.slice(2,5)


// let arr = [10,20,30,40]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.reverse()



//     let arr = [10,20,30,[40,60]]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.flat()



//  let arr = [10,20,30,40,60]

//   console.log(arr, "Before operation");
  
//   let returnedValue = arr.join(" ")
  
//   console.log(arr, "After operation");


//   console.log("Returned Value:" , returnedValue, returnedValue.length);
  


// function abc(x){

//     x()

//     console.log("I am abc fn");
    
// }


// function def(){
//     console.log("I am def fn");
    
// }


// abc(def)



// let arr = [10,20,30,40, 50]


// console.log(arr, "before operation");

// returns a new array  of the same size
// let returnedValue = arr.map(function(elllllll , i){
   
//       return elllllll %2 == 0
    
// })


// let returnedValue = arr.filter(function(elllllll , i){
   
//       return elllllll %2 == 0
    
// })


// let arr = [10,20,30,40, 50]
// console.log(arr, "before operation");
// let returnedValue = arr.forEach(function(el , i){
   
//       console.log(el*3);
      
    
// })


// let arr = [100,200,30,40, 50]

// // let arr = ["aaaa", "bbbb", "eeee", "ccccc"]

// console.log(arr, "before operation");

// let returnedValue = arr.sort(function(a,b){

//       return b-a
// })



let arr = [100,200,301,40, 50]

let returnedValue = arr.find(function(el,i){

       console.log("i am running");
       
      return el%2 ==0
})



console.log("returnedValue:", returnedValue);
