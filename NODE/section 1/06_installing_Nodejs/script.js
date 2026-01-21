const fs=require('fs');


const text=fs.readFileSync("/Users/tanishtandon/Desktop/text.txt");
console.log(text.toString());
console.log("End");