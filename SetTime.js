/*
setTimeout(()=> {
    content},
    milliseconds
)
*/

//SET TIMEOUT  --> runs only one time
setTimeout(()=>
{
    console.log("Hello");
},3000); 

//SYNCHORONUS FUNCTION

console.log("first");
console.log("Second");
console.log("third");

//ASYNCHORONUS FUNCTION

console.log("Alice");
setTimeout(()=>{
    console.log("Bob");
},5000);
console.log("Charlie");

//SET INTERVAL -- > runs in a loop 

// setInterval(()=> {
//     content},
//     milliseconds
// )

setInterval(()=>{
    console.log("Hello");
    
},3000);