//PROMISE

/*
pending
full-filled - resolve
not full-filled reject
*/

//RESOLVE &  REJECT
function portfolio(){
    return new Promise((resolve,reject)=>{
        if(true){
        resolve("Portfolio Completed");
        }
        else{
            reject("Portfolio Not Completed");
        }
    })
}
console.log(portfolio());



