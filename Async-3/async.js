
// fetch("https://fakestoreapi.com/products")
//   .then((res)=>{
//     // console.log(res);
//     return res.json()
//   })
//   .then((data)=>{
//     console.log(data);
    
//   })
//   .catch((err)=>{
//     console.log(err);
    
//   })


// console.log(1);

//   async function getData(api){

//     // try {
//     //     let res = await  fetch(api)
//     //     let data = await res.json()
//     //     console.log(data);
        
//     // } catch (error) {
//     //     console.log(error)
//     //     console.log(10);
//     // }
   
       
//          let res = await  fetch(apii)
//         let data = await res.json()
//         console.log(data);
      
  
//   }

//   getData("https://fakestoreapi.com/products")


//   console.log(2);
  
// async function data(api){

//       let res = await  fetch(api)
//         let data = await res.json()
//         console.log(data);
// }


//        data("https://dummyjson.com/users")



console.log(axios);


axios("https://fakestoreapi.com/products")
.then((res)=>{
    console.log(res)
})
.catch((err)=>{
    console.log(err);
    
})


  async function getData(api){

 
       let res = await  axios(api)
       
        console.log(res);
      
  
  }

  getData("https://fakestoreapi.com/products")