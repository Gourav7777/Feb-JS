// let p1 = new Promise((res,rej)=>{

//        res(100)

//     // rej("i wont give a single penny")
// })

// console.log(p1);

// p1
// .then((result)=>{
//   console.log(result);

// })
// .catch((err)=>{

//       console.log(err);

// })
// .finally(()=>{
//     console.log("i willl run always");

// })

function boilWater() {
  console.log("Water starts boiling");

  return new Promise((res, rej) => {
    setTimeout(() => {
      res("hotwater");
      console.log("hotwater is ready sending it....");
    }, 5000);
  });
}

function preparetea(hotwater) {

    console.log("i got", hotwater , "now preparing tea with it");
    
  return new Promise((res, rej) => {
    setTimeout(() => {
    //   res("tea");

    rej("lpg gas finished")

    if(!rej){

        
        console.log("Tea is ready and sending it....");
    }
      
    }, 4000);
  });
}

function serveTea(tea){
   console.log("got the", tea ,"serving it....");
   
     return new Promise((res,rej)=>{

        setTimeout(()=>{

            res("tea is served")
        },2000)
     })
}

boilWater()
.then((hotwater) => {

  return preparetea(hotwater)
})
.then((tea)=>{

    return serveTea(tea)
    
})
.then((data)=>{
    console.log(data);
    
})
.catch((err)=>{
    console.log(err);
    
})
