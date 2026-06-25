//1.BLOCK SCOPE
//2.GLOBAL SCOPE
//3.FUNCTIONAL SCOPE ==>used inside the function
//4.LEXICAL SCOPE ==> can be used only in function but can be called outside



//1.BLOCK SCOPE
if(true){
    let a=10;
    console.log(a);
}
// console.log(a); ==> Shows error



//2.GLOBAL SCOPE
let b=100;
if(true){
    console.log(b);
}
console.log(b);



//3.FUNCTIONAL SCOPE
function functional(){
    let str="name";
    console.log(str);
}
// console.log(str) ==>shows error



//4.LEXICAL SCOPE
function outer(){
    let num=40;
    console.log(num);

    function inner(){
        console.log(num);
    }
    inner();
    
}
outer();
