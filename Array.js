let arr=[10,20];

//length
console.log(arr.length);

//PUSH & POP  <==STACK
arr.push(30); //inserts element at last
arr.push(40);
arr.pop(); //deletes element at last
console.log(arr);

//ADD & DELETE AT FIRST <==QUEUE
arr.unshift(5);  //insert
arr.unshift(4);
arr.shift();    //delete
console.log(arr);

//SUBARRAY
console.log(arr.slice(1,3));

// //REVERSE
console.log(arr.reverse());

//SORT
console.log(arr.sort());

//CONCAT
arr2=[1,2,3,4];
console.log(arr.concat(arr2));


// 2D ARRAY
let twoD=[
    [10,20,30],
    [40,50,60],
    [70,80,90],
];

console.log(twoD[1][1]);
console.log(twoD);


for(let i of twoD){
    for(let j of i){
        console.log(j);
    }
}


for(let i in twoD){
    for(let j in twoD){
        console.log(twoD[i][j]);
    }
}


for(let i=0;i<twoD.length;i++){
    for(let j=0;j<twoD.length;j++){
        console.log(twoD[i][j]);
    }
}
