

 
//    const a = 10 

//       a  = 20
// //   console.log(a);

//     // console.log(a);
    
//     let  = 10




// let _ = 10


// let a = 10;  let c = 20;  console.log(a) 

// let str = "hello"

// str[0] = "B"


// str = "Bello"
// console.log(str)
// console.log(str[1])
// console.log(str[2])
// console.log(str[3])

// let obj = {


//     namee : 'harry',
//     age: 20,
//     passed: true
// }

// obj.namee = "garry"


//  console.log(obj.namee)
// console.log(obj)



// Debounce

// function debounce(fn,delay){

//     let timerId;
//     return (args)=>{


//         clearTimeout(timerId)
//         timerId = setTimeout(()=>{

//                fn(args)
//         },delay)
//     }

// }

// const search = (query)=>{
  
//     console.log(query);
    
// }



// const searchWithDebounce = debounce(search, 1000)
// searchWithDebounce("J")
// searchWithDebounce("Ju")
// searchWithDebounce("Jug")
// searchWithDebounce("Juga")
// searchWithDebounce("Jugad")


// Debouncing with API 


function debounce(fn, delay) {
  let timerId;

  return (...args) => {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

// API function
async function searchAPI(query) {
  

  console.log("API Call:", query);

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users?q=${query}`
  );
  const data = await res.json();

  displayData(data);
}

// Display function
function displayData(users) {
  const list = document.getElementById("list");
  list.innerHTML = "";

  users.forEach((user) => {
    const li = document.createElement("li");
    li.innerText = user.username;
    list.appendChild(li);
  });
}

// Debounced version
const debouncedSearch = debounce(searchAPI, 1000);

// Event listener
document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value;
  debouncedSearch(value);
});