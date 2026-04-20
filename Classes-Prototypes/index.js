

// let obj ={
//     namee:"harry",
//     age:30,
//     roll:40,
//     // key:"hello"
// }

// square Notation || Dot notation
// console.log(obj["namee"]);


// for(let key in obj){
    
//     // console.log(obj.key);
//     console.log(obj[key]);
    
// }





// function abc(){


// }



// console.log(abc());


// function abc(){

// }



// console.log( new abc());


function Person(n, a){

    this.namee = n
    this.age = a


}

Person.prototype.fun =function(){
        console.log("I am constructor method");
        
    }


  let p1 =  new Person("garry", 30)

  let p2 = new Person("harry", 40)

  console.log(p1);
  

  console.log(p2);
  
 