// console.log(typeof require);

//both below same
// const sum=require("./sum");

// const product=require("./product");


// const sum=require("./sum.js");

// const product=require("./product.js");


// console.log(sum,product);





// const product=require("./product");

// console.log(sum(1,2,4,56,7));

// console.log(product(1,2,4,56,7));







// const math=require("./math");




// const product=require("./product");





const {sum,product}=require("./math")


// console.log(sum,product)


console.log(sum(1,2,3,4,5));

console.log(product(1,2,3,4,5));








const user={
    name:"Tanish Tandon",
    age:20,
    address:{
        city:"NYC",
        state:"UP",
    },
    hobbies:["coding","reading","traveling"],
};


let address=user.address;

// console.log(user.address===address);

// address.pincode=201301;
// address.country="INDIA";


// address={
//     pincode:201301,
//     country:"INDIA",
// }



// console.log(address);
// console.log(user.address);

