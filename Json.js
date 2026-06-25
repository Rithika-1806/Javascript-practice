//TWO METHODS
// 1.parse() -->CONVERTS JSON OBJ TO JS
//2.stringfy() -->CONVERTS JS OBJ TO JSON

let obj={
    name:"Rithika",
    age:20,
    dept:"CSE",
    attendence:true,
    marks:undefined,
}

//2.stringfy()-->CONVERTS JS OBJ TO JSON
let user=JSON.stringify(obj);
console.log(user);


//1.parse()
let user2='{"name":"Rithika","age":24}';
console.log(JSON.parse(user2));