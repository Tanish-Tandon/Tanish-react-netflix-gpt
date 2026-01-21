function product(...nums){
    return nums.reduce((curr,acc)=>curr*acc);
}



function sum(...nums){
    return nums.reduce((curr,acc)=>curr+acc);
}

// let exports=module.exports;


// module.exports={
//     sum,
//     product,
// };




module.exports={
    sum,
    product,
};

console.log(module);

// exports.sum=sum;
// exports.product=product;






// let send=module.exports;

// send.sum=sum;
// send.product=product;

//below all same


// exports.sum=sum;
// exports.product=product;



// module.exports.sum=sum;
// module.exports.product=product;


