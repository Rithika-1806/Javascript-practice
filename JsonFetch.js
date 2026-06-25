// 2 METHODS

//1.API 
//2.Local JSON file

// 1.API 
const carts=fetch("https://dummyjson.com/carts")
  .then((res) => res.json())
  .then((data) => {
      console.log(data);
  })
  .catch((err) => {
      console.log(err);
  });



//2.Local JSON file


//File System - readFile,writeFile,updateFile,deleteFile
//utf ->language to binary [FOR COMPUTER UNDERSTANDING]
import fs from "fs";

// readFile
fs.readFile("./api.json","UTF-8",(err,data)=>{
    if(err){
        console.log(err);
        return;
    }
    else{
        console.log(data);    
    }
    let user=JSON.parse(data);
     console.log(user);
    console.log(user[0].name);
})
