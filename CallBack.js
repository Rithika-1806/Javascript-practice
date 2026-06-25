//CALL BACK

function Welcome(){
    console.log("Welcome");
}

function Greet(call){
    call();
}
Greet(Welcome);

//CALL BACK HELL

function first(call){
    setTimeout(()=>{
        console.log("First");
        
    },3000)
}
function second(call){
    setTimeout(()=>{
        console.log("Second");
        call();
        
    },3000)
}
function third(call){
    setTimeout(()=>{
        console.log("Third");
        call();
        
    },3000)
}

// third(()=>{
//     second(()=>{
//         first()
//     })
// })

second(()=>{
    third(()=>{
        first()
    })
})