//Es6+ Features [SOME OF THE MAIN FEATURES]
 
// EGMA SCRIPT --> HANDLES THE UPDATION OF JS


//1. let & const
//2 template literals(`) ==>backticks
//3. destructing [for of loop]
//4.spread[type of operator]{symbol-(...)}
//5.rest parameters
//6.default parameters
//7.arror function
//8.array powerful methods[.map(), .filter(), .reduce()]

// --------------------------------------------------------------------------------------------
//2.TEMPLATE LITERALS
let str="Rithika";
let version=2.0;
console.log("Hello"+" "+str+" version is: "+version);

console.log(`Hello ${str} version: ${version}`);

// -------------------------------------------------------------------------------------------
//3.DESTRUCTURING

// i) OBJECT destructuring
let obj={
    empId:101,
    empName:"Rithika",
    empDept:"CSE"
}
let {empId,empName,empDept}=obj;
console.log(obj);


// ii) ARRAY destructuring
let arr=[10,20,30,40,50];
let [a,b,c,d]=arr;
console.log(b);

// -------------------------------------------------------------------------------------------------
//3.SPREAD (...) [COPY & MERGE]

let arr1=[1,2,3];
// let arr2=[arr1,5,6,7,8]; ==> O/P : array will be inside another array
let arr2=[...arr1,5,6,7,8];
console.log(arr2);

//combination of spread + destructuring
let [x,y,...res]=arr2;
console.log(x); //1
console.log(y); //2
console.log(res); // 3-8

//
let obj1={
    empId1:101,
    empName1:"Alice",
    empDept1:"CSE",
    empLocation:"New York",
    empAge:20
}
let {empName1,empLocation, ...emp}=obj1;
console.log(empName1);
console.log(empLocation);
console.log(emp);

// ---------------------------------------------------------------------------------------------------

// 5.REST PARAMETER --[ANY NO. OF VALUES CAN  BE GIVEN even if there is only 2 parameter in function]
function num(a,b) {
    return a+b;
}
console.log(num(1,3));

// ---------------------------------
function num(a,b, ...nums) {      //[ANY NO OF VALUES CAN  BE GIVEN even if there is only 2 parameter in function]
    return nums;
}
console.log(num(1,3,2,4,5,6));
// ------------------------------
function num(a,b, ...nums) {      //[ANY NO OF VALUES CAN  BE GIVEN even if there is only 2 parameter in function]
    return nums;
}
console.log(num(1,3,2,4,5,6,true,"Helllooo"));

// ----------------------------------------
// 6. DEFAULT PARAMETERS
function def(name="Rithika"){
    return name;
}
console.log(def());

// 7.ARROW FUNCTION


//8.ARRAY METHODS
// IT IS SEPRATE FILE CALLED "ArrayPowMethods"