// const fs=require("fs")

// console.log("10");
// const rs=fs.readFileSync("./Address.txt","utf-8")
// console.log(rs);
// console.log("20");


const fs=require('fs');

console.log("10");
const rs=fs.readFile("./Address.txt","utf-8",(err,rs)=>{
    console.log(rs)
})

console.log("20")