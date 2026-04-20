











// let p = document.querySelector("p")



// p.classList.add("red",  "brdr","font")
// console.log(p);

// p.classList.remove("brdr", "font")


// console.log(p.classList.contains("brdr"))


// let li = document.getElementById("item")

// console.log(li.parentElement);

// console.log(li.parentElement.parentElement);

// console.log(li.parentElement.parentElement.nextElementSibling);

// console.log(li.parentElement.parentElement.nextElementSibling.children[0]);


// console.log(li.parentElement.parentElement.nextElementSibling.children[0].children[0]);


// li.parentElement.parentElement.nextElementSibling.children[0].children[0].style.backgroundColor ="yellow" 



// let h1 = document.createElement("h1")

// let h2 = document.createElement("h2")

// h2.innerHTML ="Heading-2"

// h1.innerText = "Heading-1"


// console.log(h1,h2);

// let sec = document.querySelector("section")

// sec.appendChild(h1)


// sec.append(h1, h2)

// sec.prepend(h1, h2)


function clicked1(){

    console.log("I am btn 1");
    
}


function clicked2(){
    console.log("I am btn 2");
    
}




let btn = document.querySelector("button")

let div = document.querySelector("div")


// btn.onclick = clicked1

// btn.onclick = clicked2  // over-riding



// Event-Listener way

// btn.addEventListener("click", clicked1)
// btn.addEventListener("click", clicked2)


// btn.addEventListener("click", ()=>{

//       clicked1()
//       clicked2()
// })




// let inp = document.querySelector("input")


// inp.addEventListener("keypress", (event)=>{


//       if(event.key=="Enter"){

//           console.log(inp.value)
//         }
// })




let inp = document.querySelector("input")


let h1 = document.querySelector("h1")


inp.addEventListener("input", (e)=>{


    h1.innerText = e.target.value

})