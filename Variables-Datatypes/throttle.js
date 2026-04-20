

function sendMessageWithChat(message){

   console.log("Sending message: ", message );
   
}
  

// function throttle(fn,delay){
   
//      let lastCall =0 

//      return(...args)=>{
//          let now = Date.now()
    
//          if(now-lastCall<delay){
//             return
//          }
    
//          lastCall = now 

//          fn(...args)

//      }

// }

function throttle(fn, delay) {
  let lastCall = 0;
  let timer = null;

  return (...args) => {
    let now = Date.now();

    if (now - lastCall < delay) {
      clearTimeout(timer);

      timer = setTimeout(() => {
        lastCall = Date.now();
        fn(...args);
      }, delay - (now - lastCall));

    } else {
      lastCall = now;
      fn(...args);
    }
  };
}
const throttledMessage =  throttle(sendMessageWithChat, 1000)

throttledMessage("hi")
throttledMessage("hi i am chollu")
throttledMessage("hi tu hai choolu ")
throttledMessage("baboo tu h mirchii ")
throttledMessage("okk baboo")
