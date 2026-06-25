

// let age=Number(prompt("Enter your age:"));

// // IF ELSE -----------------------------------------------------------------------------
// if(age>18){
//     alert("Eligible");
// }
// else{
//     confirm("Not Eligible");
// }
//  // TERNARY---------------------------------------------------------------------------------
// let result=(age>18)?(age<80)?alert("Eligible"):alert("Not eligible"):confirm("Eligible");

//SWITCH ----------------------------------------------------------------------------

// let marks=Number(prompt("Enter your mark"));

// switch(true){
//     case (marks>90):
//         alert("Grade A");
//         break;
//     case (marks>80):
//         alert("Grade B");
//         break;
//     case (marks>70):
//         alert("Grade C");
//         break;
//     default:
//         alert("Improve Yourself");
// }

//FOR IN --------------------------------------------------------------

let arr=[10,20,30,40];
for(let i in arr){
    console.log(arr[i]);
}


//FOR OF =====>destucturing ------------------------------------------

for(let nums of arr){
    console.log(nums);
}