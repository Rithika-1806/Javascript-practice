//8.ARRAY POWERFUL METHODS


// -------------------------------------------------------------------
// 1..map() 
//length is same as original array
//Doesn't change the original array

// SYNTAX: Array.map((value,index,array)=> return newArray)

let arr=[10,20,30,40];

arr.map((a) => console.log(a)); // a-> value
arr.map((a,i) =>  console.log(`${a} ${i}`)); // a-> value , i-> index
arr.map((a,i,ar)=>console.log(`${a} ${i} ${ar.length}`)); // a-> value , i-> index , ar->length of array

// .map() [works only for array ,not for object]
//so put object inside the array

let obj=[
    {
        name:"Rithika",
        dept:"CSE",
        age:20,
    }
]
obj.map((ob)=>console.log(ob));

// --------------------------------------------------
let obj1=[
    {
        name:"Rithika",
        dept:"CSE",
        age:20,
    },
    {
        name:"Alice",
        dept:"IT",
        age:21,
    },
    {
        name:"Bob",
        dept:"ECE",
        age:22,
    } 
]
obj1.map((ob1)=> console.log(obj1));
console.log(obj1[0].name);
console.log(obj1[1].name);
console.log(obj1[2].name);


//2. .filter();
//Length may differ
//doent change the original array
// returns the subarray


//NORMAL METHOD
let arr1=[1,2,3,4,5,6,7,8,9];
for(let i=0;i<arr1.length;i++){
    if(arr1[i]%2==0){
        console.log(arr1[i]);      
    }
}

// SYNTAX
//arr.filter((element)=>condition)
let res=arr1.filter((a1)=> a1%2==0);
console.log(res);

let obj2=[
    {
        name:"Rithika",
        dept:"CSE",
        age:20,
    },
    {
        name:"Alice",
        dept:"IT",
        age:21,
    },
    {
        name:"Bob",
        dept:"ECE",
        age:17,
    } 
]

let age=obj2.filter((a)=>a.age>18);
console.log(age);

//3. .reduce()

//length may differ
//combine  values into single value
//doent change the original array
// .map() + .filter()=.reduce();
//SYNTAX:
//arr.reduce((accumulator,currentvalue)=>{return updatedValue},initialvalue)
//arr.reduce((prev val , current value)=> {return the new value},initial value)

let arr2 = [10,20,30,40,50];

let ans = arr2.reduce((prev,curr) => {
    return prev + curr;
}, 0);

console.log(ans);

// -------------------------------------------------------
let products=[
    {name:"KFC chicken",price:500 },
    { name:"Pizza", price:400 },
    {name:"Briyani",  price:650 },
]

let cart=products.reduce((prev,curr)=>{return prev+curr.price },0);
console.log(`Total Price: ${cart}`);

// --------------------------------------------------------------
let ans1=products.map((a1)=> a1.name);
console.log(` Food List:${ans1}`);
let ans2 = products.filter((a1) => a1.price > 500);
console.log("Expensive food:", ans2);
let ans3=products.reduce((prev,curr)=>{return prev+curr.price },0);
console.log(`Total Price: ${ans3}`);
