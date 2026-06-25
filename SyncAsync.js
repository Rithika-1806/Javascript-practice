function step1(){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
        console.log("step1");   
        res(); 
    },3000)
    });
}

function step2(){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
        console.log("step2");   
        res(); 
    },3000)
    });
}

function step3(){
    return new Promise((res,rej)=>{
        setTimeout(()=>{
        console.log("step3");   
        res(); 
    },3000)
    });
}
// step1();
// step2();
// step3();



// then..catch -->works with promise
step1()
.then(step2())
.then(step3)
.catch(
    (err)=>console.error(err)
);



//try..catch -->[USE ASYNC & AWAIT]

let steps=async () => {
    try{
        await step1();
        await step2();
        await step3();
    } catch(error){
    console.log(error);
    }
};
steps();