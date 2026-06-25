let obj={
    name:"Rithika",
    age:20,
    dept:"CSE",
}

//KEYS
console.log(Object.keys(obj));//key
console.log(Object.values(obj));//value
console.log(obj);//key-value
console.log(Object.entries(obj));//key-value like stored in array

console.log(obj.hasOwnProperty("name")); //checks wheather name--> "key" is present or not
console.log(obj.hasOwnProperty("mark")); //false
//=========
// FOR IN ||
//========||
for(let keys in obj){      //key
    console.log(keys);
}

for(let keys in obj){           //values
    console.log(obj[keys]);
}

//FOR OF
for(let values of Object.keys(obj)){   //keys
    console.log(values);
}
for(let values of Object.values(obj)){   //values
    console.log(values);
}