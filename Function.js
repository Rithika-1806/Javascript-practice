
// ---------------------------------- Function types ----------------------------------------
//1.FUNCTION DECLARATION
//2.FUNCTION EXPRESSION
//3.ARROW FUNCTION
// 4.ANONYMS FUNCTION


//  1.FUNCTION DECLARATION
function greeting(){
    console.log("Hello");  
}
greeting();

// --------------------------------------
//2.FUNCTION EXPRESSION
function sum(a,b){
    console.log("Expresiion:");
    return a+b;
}
console.log(sum(1,2));


// -----------------------------------------
//3.ARROW FUNCTION
const ans=(a,b)=> a+b;
console.log(ans(10,20));

// const r= x=> console.log(x);
// r(0);


functionName = name => console.log(name);
functionName("Rithika");


// -------------------------------------------
// 4.ANONYMS FUNCTION

const age = function(){
    return 20;
}
console.log(age());