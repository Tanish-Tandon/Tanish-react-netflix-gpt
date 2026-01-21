const fs=require("fs")


// fs.writeFileSync("./test.txt","TANISH TANDON")




// const fs=require('fs');
// fs.readFile("./contact2.txt","utf-8",(err,result)=>{
//     if(err){
//         console.log("Error reading file",err);
//     } else {
//         console.log("result is", result);
//     }
// });


fs.copyFileSync("./contact.txt","./contact2.txt")