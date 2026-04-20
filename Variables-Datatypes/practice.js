
// Debouncing

// function debounce(fn,delay){ 

//   let timerId;

//     return (...args)=>{

//         clearTimeout(timerId)

//       timerId=  setTimeout(()=>{

//             fn(...args)
//         },1000)
//     }
    
// }

// const searchQuery = (query)=>{

//    console.log(query);
   
// }

// const debouncedSearch = debounce( searchQuery, 1000)

// document.getElementById("search").addEventListener("input", (e)=>{

//    debouncedSearch(e.target.value)
// })


// Throttling


function sendMessageWithChat(message){

  console.log(message);
  
}

function throttle(fn,delay){
  
  let lastCall = 0
  let timer;

   return (...args)=>{

        let now = Date.now()

        if(now-lastCall<delay){

            clearTimeout(timer)
            timer = setTimeout(()=>{
              lastCall = Date.now()
                 fn(...args)
            }, delay-(now-lastCall))
        }
       else{

         lastCall = now
         
         fn(...args)
        }
        
   }

}



const throttledMessage =  throttle(sendMessageWithChat, 1000)
throttledMessage("hello")
throttledMessage("hiii")
throttledMessage("bye")
throttledMessage("come on")