// ===============================PRIMITIVE ===================================
   // 1.STRING
var str="Rithika";
console.log(str);

//      2.NUMBER
let num=80;
let float = 8.7;
console.log(num+" "+float);

//      3.BIGINT
let bigint=34812983749238489378932578973258973n;
console.log(bigint);

//        4. BOOLEAN
let csk=true;
let rcb=false;
console.log(csk);
console.log(rcb);

//        5.NULL
let score=null;
console.log(score);

//        6.UNDEFINED

let student;
console.log(student);

// ================================== NON - PRIMITIVE ========================================

//      1.ARRAY
let arr=["rithika" ,20,true,null,undefined,{name:"Rithika"}];
console.log(arr);

let arr1=[10,20,30,40,50];
for(let i=0;i,a.length;i++){
    console.log(arr1[i]);
}

console.log(arr[5].name);

//   2.OBJECT
let obj={
    name:"Rithika",
    age:25,
    subjects:{
        sub1:"Java",
        sub2:"Python",
        sub3:"c++"
    },
    marks:[35,60,20],
}

console.log(obj.subjects.sub2);