

// console.dir(document);
console.log(document);


// const allH1 =  document.getElementsByTagName("h1")

// console.log(allH1);


// allH1[0].style.color ="white"
// allH1[0].style.backgroundColor ="green"
// allH1[0].style.fontSize ="20px"


// allH1[1].style.color ="white"
// allH1[1].style.backgroundColor ="green"
// allH1[1].style.fontSize ="20px"



// const idd = document.getElementById("hh")

// // console.log(idd);



// idd.style.color ="white"
// idd.style.backgroundColor ="green"
// idd.style.fontSize ="20px"



// const allCls = document.getElementsByClassName("cls")

// console.log(allCls);

// allCls[0].style.cssText = `

//  color:red;
//  background-color:green;
//  fontSize:20px;

// `

//   for(let item of allCls){

//       item.style.cssText = `
//        color:red;
//         background-color:green;
//        fontSize:20px;
//       `
//   }

// allCls[0].style.color ="white"
// allCls[0].style.backgroundColor ="green"
// allCls[0].style.fontSize ="20px"




// allCls[1].style.color ="white"
// allCls[1].style.backgroundColor ="green"
// allCls[1].style.fontSize ="20px"




// const q1 = document.querySelector("h1")

// console.log(q1);


// const q1 = document.querySelectorAll("h1")

// console.log(q1);



// const q1 = document.querySelector("h1")


// console.log(q1.innerText);

// console.log(q1.textContent);

// console.log(q1.innerHTML);

// q1.innerText ="hello i am innertext"

// q1.textContent = "hello world"

// q1.innerHTML =  `<p>Hi i am p inside h1</p>`





// let a = document.querySelector("a")

// console.log(a.getAttribute("href"));

// a.setAttribute("href", "https://google.com")



const arr = [
    "https://plus.unsplash.com/premium_photo-1764260944126-cbcf1587b4bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1776011469243-96615ea3dfee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1775152307180-058a1d858818?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNnx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1761850648640-2ee5870ee883?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNnx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1776179342960-8cd200afd820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MHx8fGVufDB8fHx8fA%3D%3D"
]

const imgg = document.querySelector("img")
let i =0
setInterval(()=>{

     imgg.setAttribute("src", arr[i])
     i++
      if(i>arr.length-1){
        i=0
      }
},2000)