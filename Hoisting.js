//Shows error
console.log(a);
let a=10;

// --------------------------------------------
//Shows error
console.log(b);
const b=45;


// ----------------------------------------------
//Shows undefined
console.log(c);
var c=9;


// -----------------------------------------------
hoist();  //no error
function hoist(){
    console.log("Helo");
}
hoist();


// --------------------------------------------------
hoist2(); //shows error
hoist2=()=>console.log("hi");
hoist2();



//shows error[function cannot be called inside another function]
hoist2=()=>console.log("hi");
function hoist(){
    console.log("Helo");
    hoist2();
}
hoist();