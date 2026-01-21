// // var let const

const { ObjectId } = require("mongodb")

// const { Double } = require("mongodb");


// var a=12;

// var b;


// a=12;// bug

// const b=23;



// const e;//bug







// window mein add karta hai;
// function scope hota hai
// aap firse declare kar sakte ho error nhi aayega



// var t=20;

// var t=23;
// not get error above



// let a=12;

// let a=23;

// we get error in let



// const a=23
// const b=22;


// const a=23;

// const c=2312;


// // above not update further








// TDZ   UTNA AREA JS KO PATA HAI KI VO EXIST KARTA HAI VARIABLE AAGE HI SAHIs




/// HOISTING EK VARIABLE KO JS MAI BANT HAI toh vo variabke ko memory mai le jata hai




// var -  HOIST - undefined
// let - HOIST - reference error
// const - HOIST - reference error










// console.log(nm);
// nm="TANISH"


// // ABOVE KA MATLAB HAI


// // SO ABOVE WALA DIVIDE HOGHA




// var nm=undefined;
// console.log(nm);

// nm="TANISH"








// VAR TUMAARA FUNCTION SCOPE HAI
//let/const TUMAARA BLOCK SCOPE HAI
// var a=10;



// {
//     var a=209;

//     console.log(a);

// }



// console.log(a);











// // const person={name:"Tanish",age:22};


// // person.name="TANDON";// valid

// // person={name:"TANDON",age:23};// invalid



















// const user = {
//   name: "Tanish",
//   age: 20
// };

// Object.freeze(user);

// // try to change
// user.age = 25;
// console.log(user.age); // 20 (change nahi hua)

// // try to add new property
// user.city = "Kanpur";
// console.log(user.city); // undefined (add nahi hui)







//DATA TYPES IN JS
// Primitive Data Types[AISI SAARI VALUES JINKO COPY KARNE PAR TUMHE EK REAL COPY MILJAE]
// number
// string
// boolean
// undefined
// null
// symbol
// bigInt





// reference data types[JINKO COPY KARNE PAR TUMHE USI OBJECT KA REFERENCE MILTA HAI NA KI USKI REAL COPY]
// array
// object
// function

//[] , {} , function(){}

 






//null ka matlab hota hai ki value khali hai jaan kar nhi di values

//undefined ka matlab hota hai ki value define hi nhi hui hai  ki apne ek variable banaye aur usy value nahi di to jo value by default milegi vo undefined hogi




// let a=null;
// console.log(a);//null



//symbol->unique immutable primitive value


//future mai library mai use hoga



// let u1=Symbol("id");
// let u2=Symbol("id");
// console.log(u1===u2);//false





// let a=32323827372772n //THAT n represent BIGINT









// dynamic typing in js js mai hum ek variable mai kisi bhi type ki value store kar sakte hai aur baad mai usy change bhi kar sakte hai

// let a=12;

// a=true;












//TYPEOF OPERATOR

// let a=12;

// console.log(typeof a);//number

// a="Tanish";

// console.log(typeof a);//string





// typeof null // object (bug in js)
// typeof undefined // undefined
// typeof [] // object
// typeof {} // object
// typeof function(){} // function
// typeof Symbol() // symbol
// typeof 10n // bigint
//typeof NaN // number
//NaN -> Not a Number but its type is number (bug in js)










//TYPE Coercion [concept jisme aapka ek type automatically convert hojaega]]


// "5"+1
// "51" string type mai convert hojaega

// "5"-1
// 4 number type mai convert hojaega

//concatination kardiA




// truthy and falsy values in js

// 0 ->falsy
// "" ->falsy
// null ->falsy
// undefined ->falsy
// NaN ->falsy
// false ->falsy

// "0" ->truthy
// " " ->truthy
// [] ->truthy
// {} ->truthy
// function(){} ->truthy
// true ->truthy






// why NAN is of type number
// because NaN is a special numeric value that represents an undefined or unrepresentable value in mathematics. In JavaScript, NaN is used to indicate that a mathematical operation has failed to produce a valid number. Since it is still a numeric value, its type is classified as "number" by the typeof operator.




// undeefined vs null

// undefined ka matlab hota hai ki value define hi nhi hui hai  ki apne ek variable banaye aur usy value nahi di to jo value by default milegi vo undefined hogi

//null ka matlab hota hai ki value khali hai jaan kar nhi di values



// '5'+1 = "51" (string)
// '5'-1 = 4 (number)   
// '5'*2 = 10 (number)
// '5'/2 = 2.5 (number)
// '5'**2 = 25 (number)
// '5'%2 = 1 (number)




// ARITHMETIC OPERATORS IN JS

// + - * / % **
// ++ --
// + -> addition

//comparision operators
// == != === !== > < >= <=

// == -> value check karta hai
// === -> value and type dono check karta hai

// console.log(5=="5");//true
// console.log(5==="5");//false




//ternary operator

// condition ? expr1 : expr2

// let age=18;

// let canVote= age>=18 ? "yes":"no";

// console.log(canVote);    // yes


// logical operators

// && || !

// && -> and
// || -> or




// console.log(true || expensiveFunction()); // expensiveFunction() will not be called
// console.log(false && expensiveFunction()); // expensiveFunction() will not be called



// a instance of Array
// b instance of Object
// c instance of Function

// let a=[];
// let b={};
// let c=function(){};

// console.log(a instanceof Array);//true
// console.log(b instanceof Object);//true
// console.log(c instanceof Function);//true



//a instanceof Object
//b instanceof Array
//c instanceof Object

// let a=[];
// let b={};
// let c=function(){};

// console.log(a instanceof Object);//true
// console.log(b instanceof Array);//false
// console.log(c instanceof Object);//true





// !!true -> false -> false
// !!false -> true -> true



// !!0 -> false -> false
// !!1 -> true -> true
// !!-1 -> true -> true     
// !!"" -> false -> false
// !!" " -> true -> true
// !!null -> false -> false
// !!undefined -> false -> false
// !!NaN -> false -> false


// !![] -> true -> true
// !!{} -> true -> true
// !!function(){} -> true -> true




// if else else if

// switch case

// loops
// for
// while
// do while
// for in
// for of           
// break continue

// ROCK PAPER SCISSOR GAME USING SWITCH CASE


// function rps(user,computer){

//     if(user === computer)return "draw";


//     if(user === "rock" && computer === "scissor") return "user wins";

//     if(user === "scissor" && computer === "paper") return "user wins";

//     if(user === "paper" && computer === "rock") return "user wins"; 


//     return "computer";

// }


// console.log(rps("rock","scissor"));//user wins

// console.log(rps("rock","paper"));//computer wins

// console.log(rps("rock","rock"));//draw      

// console.log(rps("paper","rock"));//user wins

// console.log(rps("paper","scissor"));//computer wins








// }















// LOOPS 



// KAHAA SAI JANA HAI  KAHA TAKH JANA HAI STEP KITNA HAI


// for(initialization; condition; increment/decrement){
//     //code
// }






// kaha se jana hai -> kaha takh jana hai  -> kaise jana hai.  -- for loop









// kaha se jana hai -> kab rukna hai -> kaise jana hai.  -- while loop



 






// start
//while(end){
     //code}
     //change condition





// }









// let i=12;
// do {

//     console.log(i);
//     i++;

// }


// while(i<10);








// 




// let i=1;

// while(i<16){
//     if(i %2===1){
//         console.log(i);
//     }
//     i++;
// }




// let i=1;

// while(i<=15){
//     if(i%2===0){
//         console.log(i);
//     }
//     i++;
// }










//





// let val=prompt("Enter a number");


// for(let i=1 ;i<=val;i++){
//     if(i %2 ===0){
//         console.log(i);
//     }

// }











// for (let i=1;i<=15;i++){
//     if(i%2===1){
//         console.log(i);
//     }
// }









// Math.floor  point ke baadh ko hata deta hai


























// functions in js

// function declaration
// function expression
// arrow functions

// IIFE -> Immediately Invoked Function Expression

















// function dance(){

//     console.log("dancing");



//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");
//     console.log("dancing");



// }






// dance();
// dance();
// dance();
// dance();
// dance();









// function dance(){
//     return "dancing";

// }



// dance();
// dance();
// dance();
// dance();
// dance();        
















// fat arrow function

// const func=()=>{

//     console.log("hello world");
// }



// func();






// function declaration

// function abcde(){
    
// }


// function expression

// let fnc=function abcde(){


// }




// fat arrow function

// let fnc=()=>{

// }





// function print(v1){
//     console.log(`${v1} nach rha hai`);
// }


// print("ghhoda");








// function add(a,b){// parameters
//     console.log(a+b);
// }



// add(12,23);   // arguments
















// function add(a=0,b=0){// parameters with default values
//     console.log(a+b);
// }
// add(12);   // arguments
// add(12,23);   // arguments
// add();   // arguments
















// REST AND SPREAD OPERATOR IN JS

// spread operator -> ... -> used in function call and array literals

// rest operator -> ... -> used in function parameters
// function abcd(...val){
//     console
// }


// abcd(1,2,3,4,5,6,7,8,9);










// function sum(...nus){// rest operator
//     let total=0;
//}

// sum(1,2,3,4,5,6,7,8,9);





















// return jaha sai ayee wahi dalungi


// function abcd(v){

// return 12;
// }

// let val=abcd();

// console.log(val);








// first class functions in js

// functions are treated as first class citizens in js
// means functions can be treated like any other variable
// can be passed as arguments to other functions
// can be returned from other functions
// can be assigned to variables

//value ki tarah treat kar sakte hai functions k
// 




// function greet(val){
//  val();// 
 
// }

// 

// greet(function(){
//     console.log("hello world");
// });














// Higher Order Functions in JS

// return kare functions ko ya fir function ko as a parameter le sakte hai returnn mai bhi kar sakte hai


// function abcd(){
//     return function(){
//         console.log("hello world");
//     };
// }






// abcd()(); 



// function greet(val){
// }

// greet(function(){

// })





// pure and impure functions in js

// aisa fnc jo ki bahar ki value naa badle vo pure function hota hai
// aisa fnc jo ki bahar ki value ko badal de vo impure function hota hai







// let a=13;


// function pure(){
//     console.log("hehe")
// }

// function impure(){
//     a++;
// }














// CLOSURES IN JS
// ek func jo return kare ek aur function aur return hone wala function  humesha apne parent function ke variables ko access kar sakta hai chahe parent function ka execution complete ho chuka ho

// function outer(){
// let a=23;


// return function (){
//     console.log(a);
// }
// }












// Closure tab banta hai jab inner function outer function ke variables ko yaad rakhta hai, even after outer function finished.




// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// let fn = outer();
// fn(); // 1
// fn(); // 2
// fn(); // 3








// Spread Operator (...) – “EXPAND / PHAILANA”

// 👉 Used to expand elements of an array/object into individual values.
// let arr1 = [1, 2, 3];
// let arr2 = [...arr1, 4, 5];

// console.log(arr2); // [1, 2, 3, 4, 5]





// let nums = [10, 20, 30];

// function add(a, b, c) {
//   console.log(a + b + c);
// }

// add(...nums); // 60










// 2️⃣ Rest Operator (...) – “COLLECT / JAMA KARNA”

// // 👉 Used to collect multiple values into a single array (mostly in function parameters).



// function sum(...numbers) {
//   console.log(numbers);
// }

// sum(1, 2, 3, 4);
// // Output: [1, 2, 3, 4]






















// Higher Order Function (HOF)
// Simple Definition:

// Jo function kisi function ko argument me le ya function return kare – wo HOF hota hai.





// function greet(fn) {
//   fn();
// }

// greet(function () {
//   console.log("Hello");
// });















//lexical scope

// function abcd(){
//     let a=12;


//     function xyz(){
//   let b=23;
// }










// IIFE -> Immediately Invoked Function Expression
// IIFE ek aisa function hota hai jo define hote hi call ho jata hai.

// (function (){
// })();//IIFE




// hpoisting in functions bannai sai phele kisi chizz ko cchalana




// // TDZ -> temporal dead zone
// var → hoisting + undefined
// 👉 let/const → hoisting + TDZ


// abcd();




// function abcd(){
//     console.log("hello world");
// }
//works because of hoisting




// abcd();

// let a=function abcd(){
//     console.log("hello world");
// }

//doesnot work because function expression is not hoisted



// 








// for Each ->👉 Array ke liye use hota hai
// 👉 Har element par function chala deta hai

// let arr = [10, 20, 30];

// arr.forEach(function(value) {
//   console.log(value);
// });






// Sirf arrays ke liye

// break / continue kaam nahi karta

// Mostly functional style









    // 2. for...of

    // 👉 Values nikalne ke liye use hota hai
    // 👉 Array, String, Map, Set sab pe chal jata hai


    // let arr = [10, 20, 30];

    // for (let val of arr) {
    //   console.log(val);
    // }








    //or...in

// 👉 Keys / index nikalne ke liye use hota hai
// 👉 Mostly objects ke saath use hota hai




// let user = {
//   name: "Tanish",
//   age: 20
// };

// for (let key in user) {
//   console.log(key, user[key]);
// }



// forEach → “array ke har item pe function chalao”

// for...of → “value chahiye”

// for...in → “key chahiye”





// function abcd(){
// return function()
// }







// arrow vs normal functions

// this ka behaviour alag hota hai arrow functions mai normal functions ke comparison mai   


// normal functions ka this uske caller ko point karta hai
// arrow functions ka this uske surrounding lexical context ko point karta hai




// add(...arr)   // spread
// function add(...nums) // rest



// | Agar `...` **right side** me hai            | = **SPREAD** |
// | ------------------------------------------- | ------------ |
// | Agar `...` **left side (parameter)** me hai | = **REST**   |














//Array methods

// map
// filter
// reduce
// find
// some
// every
// includes
// indexOf              
// push pop shift unshift
// slice splice
// concat
// join
// reverse
// sort
// forEach
// flat
// flatMap
// fill
// toString
// toLocaleString
// entries keys values
// findIndex
// lastIndexOf          
// copyWithin
// isArray          







// let arr=[10,20,30,40,50];

// arr.splice(2,1);    // khaa sai value hatani hai aur konsi hatani hai






// let arr=[10,20,30,40,50];

// let newArr=arr.slice(1,4); // khaa sai start karna hai aur kaha tak jana hai

// console.log(newArr);
















// map filter reduce for each function par hota hai




// map sirf tabh use karo jabh apko naya array banana hai pichle array le data ke basis par 





// map dikhte hi sath mai ek blank array bana lia karo




//map -> ek ek karke sab element par function chalata hai aur return karta hai ek naya array jisme ki vo sare values hote hai jo function ne return kiye hote hai







// let arr=[1,2,3,4,5];

// let newArr=arr.map(function(val){
//     return val*2;
// })













// let arr=[1,2,3,4,5];

// arr.filter(function(val){
//     if(val >4)return true;
// });

// filter -> ek ek karke sab element par function chalata hai aur return karta hai ek naya array jisme ki vo sare values hote hai jinke liye function ne true return kiya hota hai




























//reduce ek ek karke sab element par function chalata hai aur ek single value return karta hai jo ki function ke andar defined hoti hai




// let arr=[1,2,3,4,5];

// arr.reduce(function(accumulator,curVal){
//     return accumulator+curVal;
// },0);







// let arr=[10,20,30,40,50];

// let ans=arr.reduce(function(acc,curr){
//     return acc + curr},0);

// console.log(ans);























//array destructuring in js.  


// let arr=[10,20,30,40,50];

// let [a,b]=arr;









// let arr=[10,20,30,40,50];

// let arr3=[...arr];











// push adds element at the end of the array
// pop removes element from the end of the array
// unshift adds element at the beginning of the array
// shift removes element from the beginning of the array







// let fullname=["Tanish","Tandon"];

// let [firstName,lastName]=fullname;



















// Array is for multiple values in order,
// Object is for multiple properties of one entity.


























// objects tabh banega jabh ek entity ke bare mai sabh kuch chaiyeh
// key value pairs mai data store karta hai










// let obj={
//     name:"tanish",


// }

// access kar skte hai

//obj.name 

// obj['name'] convert kardega if nhi hogha toh 







// let obj={
//     name :"TANISH",
//     age:25,
    

// };
// let aa="name";

// obj.aa;   yeh convert nhi hogha object mai 

















// let obj={
//     name :"TANISH",
//     age:25,
    

// };
// let aa="name";

// obj[aa]   yeh convert name ajaaega hogha object mai 











// const user={
//     name:"TANISH",
//     address:{

//         city:"AGRA",
//         pin:231,



//         locations:{
//             lat:23.2,
//             lng:33.3,
//         },

//     },
// };


// let {lat,lng}=user.address.locations;




//  let obj={
// name:tanish,
// age : 23 ,

// email:232,




// address:{
//     city:"BHOPAL",
// }
// };






// let obj2=JSON.parse(JSON.stringify(obj));

//. onject ko JSON string mai convert kardo
// .parse real oibject mai wapas leataa hai








//optionak chaining

//optional chaining

//user?.address?.city?.get?.








// object destructuring






// const user={
//     "first-name":"TANISH",


// };


// let {"first-name":firstName}=user;
















// const course={
//     title:"java",
//     duratuon:"4 weeks",
// };



// Object.entries(course).forEach(function(val){
//     console.log(val[0]+ ":" + val[1]);

// });

















// DEEP CLONE 


// const obj1={info : { score:80}};

// let newObj=JSON.parse(JSON.stringify(obj1));

// newObj.info.score=100;


// spread operator sai nested nhi copy hota in object

// JSON stringify and parse sai karte hai isliyee




//above isme newObj value change obj1 value wahi rhegi












// Object  --(stringify)-->  JSON String  --(parse)-->  Object




// 🔹 JSON.stringify() – Object ➝ String

// 👉 Kaam: JavaScript object ko JSON string me convert karta hai
// let student = {
//   name: "Tanish",
//   age: 20,
//   course: "B.Tech"
// };

// let jsonString = JSON.stringify(student);

// console.log(jsonString);

// {"name":"Tanish","age":20,"course":"B.Tech"}



// 🔹 JSON.parse() – String ➝ Object

// 👉 Kaam: JSON string ko wapas JavaScript object me convert karta hai


// let data = '{"name":"Tanish","age":20,"course":"B.Tech"}';

// let obj = JSON.parse(data);

// console.log(obj);


// { name: "Tanish", age: 20, course: "B.Tech" }


// JSON.stringify(): JavaScript object ko JSON string me convert karta hai

// JSON.parse(): JSON string ko JavaScript object me convert karta hai






// deep copy. vs shallow copy

// 🟡 Shallow Copy (Upar-upar se copy)

// 👉 Sirf first level copy hota hai
// 👉 Andar ke objects / arrays same reference share karte hain
// let obj1 = {
//   name: "Tanish",
//   address: {
//     city: "Kanpur"
//   }
// };

// let obj2 = { ...obj1 };   // Shallow copy




// obj2.address.city = "Delhi";





// console.log(obj1.address.city); // Delhi 😱
// obj1 bhi change ho gaya!











// Deep Copy (Pura andar tak copy)

// 👉 Complete new memory banti hai
// 👉 Nested object bhi alag hota hai
// 👉 Ek change karo, dusra affect nahi hota

// Example:




// let obj1 = {
//   name: "Tanish",
//   address: {
//     city: "Kanpur"
//   }
// };

// let obj2 = JSON.parse(JSON.stringify(obj1));  // Deep copy
// obj2.address.city = "Delhi";
// console.log(obj1.address.city); // Kanpur ✅ safe




// Shallow Copy:
// obj1 ----> address ----> city
//    \
//     ----> obj2 ----> same address ----> same city







// Deep Copy:


// obj1 ----> address1 ----> city1

// obj2 ----> address2 ----> city2   (alag alag)













































 










































 




































// PART 2


// DOM.  DOM MANUPULATION



//node element text comment



//  DOM MANIPULATION


// 
// html se Element selelct kanra




// text badlna
// html badhlna 
// css badhlnaattribute
// event listener














// documnet.querySelector("h1")
//.  // documnet.querySelectorAll("h1").  // array jaoisa structure dikega







// let h1=document.querySelector('h1');






// h1.innerHTML="<i>hey</i>";



// let a=document.querySelector("a");


// a.href="https://www.google.com";




// let a=document.querySelector("a");


// a.setAttribute("href","https://www.google.com");








// let img=document.querySelector("img");


// img.setAttribute("src","https://in.pinterest.com/pin/4714774604892982/");











// let a=document.querySelector("a");

// console.log(a.getAttribute("href"));



// a.removeAttribute("href");









// create element
// append prepend karo jaha bhi element chaiyeh waha



// let h1= document.createElement("h1");


// h1.textContent="hello ji ";


// document.querySelector("body").prepend(h1);


















// js sai  css change karna



// let h1=document.querySelector("h1");



// h1.style.color="red";


// h1.style.backgroundColor="yellow";





// h1.classList.add("huu")



// h1.classList.toggle("huu");







// in id we not use # and in querySelector we use #

// document.getElementById("apple");

// document.querySelector("#apple");











 










// let buy=document.querySelectorAll(".buy-now");



// console.log(buy);









// document.querySelectorAll look like array type but not array collection




// let lis=document.querySelectorAll("li")

// lis.forEach(function(val){
//     console.log(val.textContent);
// })


// or 



// let lis=document.querySelectorAll("li");

// for(let i=0;i<lis.length;i++){
//     console.log(lis[i].textContent);
// }






// textContent new method hai



















// 1️⃣ innerText

// 👉 Sirf visible text deta hai (jo screen par dikh raha ho)


// <div id="box">
//   Hello <span style="display:none">World</span>
// </div>


// let el = document.getElementById("box");
// console.log(el.innerText);

// Hello




// ❌ World nahi aaya kyunki wo hidden hai.























// 2️⃣ textContent

// 👉 Saara text deta hai, chahe visible ho ya hidden


// console.log(el.textContent);

// Hello World



// ✔ Hidden text bhi include hota hai
// ✔ Fast hota hai (performance wise)










// 3️⃣ innerHTML

// 👉 HTML + text dono deta hai


// console.log(el.innerHTML);



// Hello <span style="display:none">World</span>

// ✔ Tags bhi milte hain
// ✔ Isse tum HTML change bhi kar sakte ho



// el.innerHTML = "<h1>Hi Tanish</h1>";











// 🔥 Quick Difference Table
// Property	Kya deta hai	Hidden text 	HTML tags
// innerText	Visible text	❌ No	❌ No
// textContent	All text	✅ Yes	❌ No
// innerHTML	HTML + text	✅ Yes	✅ Yes
// 💡 Kab kya use kare?

// Sirf text chahiye (safe & fast) → textContent

// User ko jo dikh raha hai wahi chahiye → innerText

// HTML insert / get karna hai → innerHTML


// remove attribute














// let ul=document.querySelector("ul");
// let li=document.createElement("li");



// li.textContent="NEW TASK";

// ul.appendChild(li);










 
//  toggle nhi hoghi hatadega nhi laghadega































// Event listener










 



// event matlab koi action hua

// event listener ka matlab hai apne koi action ka reactin dia







// let h1=document.querySelector("h1");


// h1.addEventListener("click",function(){
//     h1.style.color="red";
// });


// h1.addEventListener("dblclick",function(){
//     h1.style.color="yello";
// })



// h1.removeEventListener("dblclick";)





// let input=document.querySelector("input");

// input.addEventListener("input",function(evt){
//     console.log(evt.data);// we get data immediately while type
// })















// let input=document.querySelector("input");

// input.addEventListener("input",function(dets){
//     console.log(dets);
// })




//below null aega toh kuch nhi print hogha upar wale code ka resolve hai

// below line wise print


// let input=document.querySelector("input");

// input.addEventListener("input",function(dets){
  


//     if(dets.data!=null){
//         console.log(dets.data);
//     }


// });







// let input=document.querySelector("input");

// input.addEventListener("input",function(dets){
//     if(dets.data!=null){
//         console.log(dets.data);
//     }
// })






// seperate print 
// let input=document.querySelector("input");

// input.addEventListener("input",function(dets){
//     console.log(dets);
// })







// change  event tab chaleg jabh \\



// let sel=document.querySelector("select");
// let device=document.querySelector("#device");





// sel.addEventListener("change",function(dets){

//     device.textContent="device selected";
//     console.log(dets);
// })





// window events





// let h1=document.querySelector("h1");




// window.addEventListener("keydown",function(dets){

//     if(dets.key === " "){
//         h1.textContent="SPC";
//     }

//     else{
//         h1.textContent=dets.key;
//     }
// });







// let btn=document.querySelector("#btn");

// let fileinp=document.querySelector("#fileinp");



// btn.addEventListener("click",function(){
//     fileinp.click();
// });




// fileinp.addEventListener("chnage",function(dets){
// const file=dets.target.files[0];

// if(file){
//     btn.textContent=file.name;
// }




// });



// let form=document.querySelector("form");

// let inputs=document.querySelectorAll("input");

// form.addEventListener("submit",function(dets){
     

//     dets.preventDefault();  // stop to submit the form




// })




// let abcd=document.querySelector("#a");


// abcd.addEventListener("mouseover",function(){
//     abcd.style.backgroundColor="yellow";
// });

// abcd.addEventListener("mouseout",function(){
// })
















// event object is e here contain all details



 
// let abcd=document.querySelector("#a");

// abcd.addEventListener("click",function(e){
//     console.log(e);
// })




// let form=document.querySelector("form");


// form.addEventListener("submit",function(e){
   
//     e.preventDefault();
// })



















































//event bubbling kya hota hai jaise humnejaise 
// suppose karo main uske andar nav uske andar button agar jaise humne click kia button par usspar koi event nhi lagha hai toh uske parwent par jaega uss par nhi hai atoh aur uske parent par jaega esse jata rhega parent jabh takh event na miljae agar evnet nhi hai toh kuch nhi hogha
// one twist in event bubbling  agar parent and child sbke pass event listener hai aur child ka event listener chala toh phir parent ka bhi chalega agar hai toh




















//event capturing
// agar yaha jaise true lagha hai toh yeh capturing matlab sbse phlee yeh chalega uske baadh baki aagar jinn par true hai vo phelee chala usske baadh baaki wale jinn par true hai vo chale nhi hai toh iss true chalne ke baadh chaleege



// a.addEventListener("click",function(){
//     console.log("a clicked");
// },true);





 













// event click  ,dblclick,mouseover etc are events uske badle kya hogha like function ke andar likha hai vo listener hai







// phele capturing hi hota hai phir bubbling but maximum time bubbling use in this era



















// let nm=document.querySelector("#name");

// let form=document.querySelector("form");


// form.addEventListener("submit",function(dets){


//     dets.preventDefault();
//     if(nm.value.length <= 2){
//         document.querySelector("#hide").style.display="initial";

//   }


//     else{

//         document.querySelector("#hide").style.display="none";

         

//     }
// })






// use regex in form validation




// let email=document.querySelector("#email");

// let password=document.querySelector("#password");


// let form=document.querySelector("form");




// form.addEventListener("submit",function(dets){
//     dets.preventDefault();

//     const emailRegex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;



//     const passwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;



//     let emailans=emailRegex.test(email.value);

//     let passwordans=password.test(password.value);



//     if(!emailans){
//         document.querySelector("#emailerror").textContent="Email is incorrect";
//     }


//     if(!passwordans){
//         document.querySelector("#passwordError").textContent="password is incorrect";
//     }


     
     

// })








// value used for inputs 
// textcontent used for tag ka text nikalne yaa set kaarne ke liyee
























// TIMES AND INTERVALS


// SET TIMEOUT AND SET TIME INTERVAL







// EK BARR CHALTA HAI
// setTimeout(function(){
//     console.log("TANISH");
// },5000)








// BARR BARR CHALTA HAI 
// setInterval(function(){
//     console.log("TANISH");
// },5000);
















// let tm=setTimeout(function(){
//     console.log("TANISH");
// },5000)


// clearTimeout(tm);








// let tm=setInterval(function(){
//     console.log("TANISH");
// },5000)


// clearInterval(tm);












// let cnt=0;

// let interval=setInterval(function(){
//     if(cnt>=1){
//         cnt--;

//         console.log(cnt);
//     }

//     else clearInterval(interval);
// },2000) 



















// LOCAL STORAGE AND SESSION STORAGE AND COOKIES






// LOCAL STORAGE BROWSER KE ANDAR DATA STORE KARNA BROWSER BANDH HONE PAR BHI STORE RHEGA







// SESSION STORAGE DATA TEMPORARY STORE HOTA HAI BROWSER BANDH DATA GAYA 





// COOKIE YEH BHI DATA STORE KARTA HAI ADN AAAPKA DATA BROWSER kE COOKIES NAAM KI PROPERTY MEIN SAVE HOTA HAI AND YEH COOKIE CONCEPT KAM DATA YAA LIGHT DATA KEE LIYE HOTA HAI





















// local storage
// store kaise kare-setItem
// data fetch kaISE KARE-getItem
// remove kaise kare-removeItem
// updatee kaise kare-setItem
//clear






// localStorage.setItem("name","TANISH"); 





// let val=localStorage.getItem("name");

// localStorage.removeItemItem("name");


// yeh update mai bhi hum setItem use karte hai agar value nhi hoti hai toh  bana deta hai like name nhi hai toh add kardega aur agar hai toh jo overwrite karna hai vo kardega

// localStorage.setItem("name","TANISAH");














// SESSION STORAGE MAI BHI SAME SET ITEM REMOVE ITEM GET ITEM SABH HAI TAB BANDH KARTE HI GAYAB TEMPORARY DATA STORE KE LIYE HOTA HAI

















// COOKIES -- 4kb small data store karne ke liye hota hai





// localstorage.  sirf string save karta hai
// but json stringify karke kar skte hai
// array vagera store nhi kar skte hai locak storage mai toh JSON STRINGIFY KA USE KARKE KARTE HAI AUR PHIR MAI CONVERT KARNE KE LIYE PARSE JSON.PARSE KA USE KARTE HAI


// localStorage.setItem("FRIENDS",JSON.stringify(["TANISH","AMITA","VIGA"]));

 
// phir 

// localStorage.getItem("FRIENDS");

// JSON.parse('["TANISH","AMITA","VIGA"]')





//OR





// let fr=JSON.parse(localStorage.getItem("FRIENDS"));
// console.log(fr);





// local storage store only strings because uski API HI ESSI BANI HAI ARRAY AND OBJECT KAR SKTE HAI LEKIN JSON.stringify and parse karo phir









 

























//  scope apne variables aur function ko kaha takh use kar skte ho

///

//function scope  - function ke andar hi use ho skti hai
// global scope - poore code main kahi bhi use ho skti hai
//block scope - {} curly braces mein hi use ho skti hai

 




//function scope
// function abcd(){
//     var a=12;
    
// }




//block scope
// {

// }



// global scope
// var a=12;
























// execution context[hypothetical concept hai]
// js sbse pehle jaise hi apka function dekhta hai sbse phele js banata hai excecution context , yeh ek process hai jo ki different phases main chalta hai, memory phase and doosre kaa naam hai excecution phase
// Execution Context ek environment hota hai jahan JavaScript code execute hota hai.
// Isme JS engine ko pata hota hai:

// variables kya hain

// functions kya hain

// this kis taraf point kar raha hai





// 1️⃣ Memory Creation Phase (ya Memory Phase)

// 👉 Is phase me code execute nahi hota, sirf memory allocate hoti hai.

// Is phase me:

// Variables ko memory milti hai (initial value = undefined)

// Functions ko poora function definition mil jata hai

// this keyword set hota hai


// Example:

// var a = 10;
// function greet() {
//   console.log("Hello");
// }


// 🔍 Memory Phase me:

// a → undefined
// greet → function greet() { console.log("Hello"); }



// Execution Phase

// 👉 Is phase me code line by line execute hota hai

// Is phase me:

// Variables ko actual value milti hai

// Functions call hote hain

// Calculations perform hoti hain

// 📌 Same example execution phase:

// a → 10
// // greet() → "Hello" print hoga



// Complete Flow Example
// var x = 5;

// function square(num) {
//   return num * num;
// }

// var result = square(x);

// 🔸 Memory Phase
// x → undefined
// square → function
// result → undefined

// 🔸 Execution Phase
// x = 5
// square(x) → square(5) → 25
// result = 25



// ⚠️ Important Points (Interview Ready)

// Execution Context Global Execution Context se start hota hai

// Har function call pe new execution context banta hai

// Pehle Memory Phase, phir Execution Phase

// Hoisting ka reason = Memory Phase







































// Scoping kya hota hai?

// Scoping ka matlab hota hai:

// Variable ko kahan se access kiya ja sakta ha








// Lexical Scoping (Static Scoping)
// 👉 Definition:

// Lexical scoping me variable ka scope code likhte time decide hota hai,
// na ki function call hone ke time.

// 📌 Matlab:

// Function apne parent (jahan define hua) scope ko yaad rakhta hai

// 🔥 JavaScript uses Lexical Scoping

// let a = 10;

// function outer() {
//   let b = 20;

//   function inner() {
//     console.log(a); // 10
//     console.log(b); // 20
//   }

//   inner();
// }

// outer();

// Explanation:

// inner() function outer ke andar define hua

// Isliye inner() ko a aur b dono mil gaye

// Chahe inner() kahin bhi call ho

// 📌 Scope chain = lexical position ke basis par

// ❗ Important Line:

// Function jahan likha gaya hai, wahi decide karta hai ki usko kaunse variables milenge




// 2️⃣ Dynamic Scoping
// 👉 Definition:

// Dynamic scoping me variable ka scope function call ke time decide hota hai

// 📌 Matlab:

// Function ko variables caller function se milte hain


// JavaScript me Dynamic Scoping nahi hoti

// (Lekin kuch languages me hoti hai jaise old Lisp, Bash partially)


// let a = 10;

// function foo() {
//   console.log(a);
// }

// function bar() {
//   let a = 20;
//   foo();
// }

// bar();
//output 10 in lixical
// output 20 in dynamic

// ✅ Lexical → "Jahan likha, wahi scope"

// ❌ Dynamic → "Jisne call kiya, uska scope"




// LEXICAL AND DYNAMIC SCOPE



// JS MAI FOLLOW LEXICAL SCOPING


// LEXICAL SCOPE ki AAAP KAHA PAR PHYSICALLY AVAILABLE HO YEH POORI TAAREKE SE DEPEND KARTA HAI KI AAP KYA ACCESS KAR PAOGE lexical means physically. JS LIXICAL HI HOTI HAI




// function abcd(){
//     let a=12;

//     function defg(){
//         console.log(a);
//     }
// }








//dynamic scoping kaha sai call kar rhe ho uspe depend karega ki kya value milegi

// let a=12;

// function abcd(){
//     console.log(a);

// }

// function defg(){
//     let a=13;
//     abcd();
// }

// defg();
//iska output 12 aegaa
// agar dynamic scope hoti hai toh 13 ataa lekin yeh lexical hai js isliye 12




















// Closure kya hota hai?

// Closure tab banta hai jab:

// Ek function apne lexical scope ke variables ko yaad rakhta hai,
// chahe outer function execute ho chuka ho

// 📌 Simple words me:

// Function + uska surrounding data = Closure

// 🔑 Basic Example
// function outer() {
//   let count = 0;

//   function inner() {
//     count++;
//     console.log(count);
//   }

//   return inner;
// }

// const fn = outer();
// fn(); // 1
// fn(); // 2
// fn(); // 3

// 🔍 Yahan kya ho raha hai?

// outer() execute hua

// count memory me create hua

// inner() return hua

// outer() ka execution context destroy ho gaya

// BUT inner() ne count ko yaad rakha → ✅ closure
// closures hote hai functions jo kisi parent function ke andar ho aur andar wala function return ho rha ho, and returning function use kare,parent function ka koi variable

// function abcd(){
//     let a=12;

//     return function(){
//         console.log(a);
//     };
// }

// iska fayda hai private variables kar skte ho


// yeh sach hai fnc ke katam hone par aapka func and uske variables ktm hojaate hai , par jab bhi closure bnata hai toh aapka fnc aur uske variables ka ek backlink banaya jaata hai aur uska naam hota hai [[environmennt]]. toh function katam bhi hojae toh uski ek copy ban chuki hai piche 


//  function abcd(){
//     let a=12;

//     return function(){
//         console.log(a);
//     };
// }
// abcd();























// this keyword special special keyword hai, kyuki jaise ki baaki saare keyword ki value yaa unka nature smae rheta hai iss batt sai ke aap usey kaha use kar rhe ho


// global scope


// window hai prime minister -- supreme 




// global scope
// console.log(this);   //this ki value window hoti hai


//function ke andar
// function abcd(){
//     console.log(this);
// }; //this ki value window hoti hai
// abcd();








/// let obj={
//     name:"TANISH",
//     sayname:function(){
//         console.log(this);
//     },
// };


// obj.sayname();// this ki value jo hai wahi aaegi na ki window


//object ke andar function method kahege upar example hai dekhlo
//method mAI hamesha object hoti hai



  



// event handler
// document.querySelector("h1").addEventListener("click",function(){
//     console.log((this.style.color="red"));
// });
//this isme wahi hogha jiiss par event handler lagahaa toh output red aaega










// class 
//  class Abcd{
//     constructor(){
//         console.log("TANISH");
//         this.a=12;
//     }
//  }
// let val=new Abcd();


// blank object baega usme a ki value 12







// method ke andar arrow function nhi lagana vrna this apni value loose kardega aur window ke barabar hojaega
// let obj={
//     name:"TANISH",
//     age:18,
//     sayname:()=>{
//         console.log(this);
//     },

// };

// obj.sayname();



// this ki value   -----
// global-window
// function-window
// method with es5 fnc-Object
// method with es6 arrow fnc-window
// es5 function inside es5 method -window
// arrow function inside es5 method-Object
// even handler-Element
// class-blank Object



//this keyword (JavaScript)

// this current execution context ko refer karta hai — yaani kis object ke andar se function call ho raha hai.

// ⚠️ this ka value function call hone ke tareeke par depend karta hai, function likhne par nahi.



// this batata hai function ka current owner kaun hai.


// 👉 this kya hai?

// this ek keyword hai jo batata hai:

// “Is function ko kisne call kiya hai?”

// Ya simple words me:

// this = current owner / current object

// 🔹 Ekdum simple example
// const student = {
//   name: "Tanish",
//   sayName() {
//     console.log(this.name);
//   }
// };

// student.sayName();


// ✔️ Output: Tanish

// 👉 Yahan this = student
// kyonki student ne function call kia










// call apply bind
// function ko call karte waqt aap set kar skte ho ki uski this ki value kya hoghi







// call

// let obj={
//     name:"TANISH",
//     age:25,
// };


// function abcd(){
//     console.log(this.age);
// }

// abcd.call(obj);
// output agea 26 

// abcd.call hi kyoki function call hogha 


//OR



// let obj={
//     name:"TANISH",
//     age:25,
// };


// function abcd(a,b,c){
//     console.log(this,a,b,c);
// }

// abcd.call(obj,1,2,3);







//  let obj={
//     name:"TANISH",
//     age:25,
// };


// function abcd(a,b,c){
//     console.log(this,a,b,c);
// }

// abcd.apply([obj],[1,2,3]

// );

// iN APPLY send only two parameters and in the form of array












//  let obj={
//     name:"TANISH",
//     age:25,
// };


// function abcd(a,b,c){
//     console.log(this,a,b,c);
// }

// let fnc=abcd.bind(obj,1,2,3);
// fnc();

// bind ke alag sa function bana leta hai aur usme 
// duplicate function dedega jo fnc mai


























// Pehle 1 line pakad lo

// Function ka this galat ho jaata hai kabhi-kabhi.
// call / apply / bind usko sahi karne ke tools hain.

// 👶 Bachche jaisa example
// Ek function hai:
// function bol() {
//   console.log(this.name);
// }

// Ek object hai:
// const person = {
//   name: "Tanish"
// };

// Ab problem 👇
// bol(); 


// ❌ Output: undefined

// 👉 kyunki JS bolta hai:

// “Mujhe nahi pata this kaun hai, chalo window maan leta hoon”

// 🔧 Solution = call
// 1️⃣ call = abhi call + this set
// bol.call(person);


// JS ko bol rahe ho:

// “Function bol, par this = person maan lo”

// ✔️ Output:

// Tanish

// 🔧 apply = call jaisa hi (bas array)
// bol.apply(person);


// ✔️ Output same: Tanish

// 👉 Difference ignore kar sakte ho abhi (sirf exam ke liye).

// 🔧 bind = baad me call
// const newBol = bol.bind(person);


// 👉 Ab JS ne yaad kar liya:

// “jab bhi newBol chale, this = person hi hoga”

// newBol();


// ✔️ Output:

// Tanish

// 🧠 Yaad rakhne ka super trick
// 📞 call

// 📦 apply
// 🔗 bind

// call → “abhi bolo”

// apply → “abhi bolo (array ke saath)”

// bind → “baad me bolna”













// e represents the event object that contains information about the event triggered by the user.e ki definition (one-line, clear)

// e ek event object hai jo browser automatically function ko deta hai, jisme us event ki saari details hoti hain.

// 🔎 Thoda explain (simple words)

// Jab koi event hota hai (click, keydown, submit)

// Browser function ko call karta hai

// Aur first parameter me ek object bhejta hai

// Us object ko hum e bol dete hain

// element.addEventListener("click", function (e) {
  // yahan e = event object
// });


























// function CreatePencil(name,price,color,company){
//     this.name=name;

//     this.price=price;

//     this.color=color;

//     this.company=company;


//     this.write=function (text){
//         let h1=document.createElement("h1");

//         h1.textContent=text;

//         h1.style.color=color;

//         document.body.append(h1);
//     }
// }





// let pencil1=new CreatePencil("Natraj",10,"black","natraj");



// new sai chalne wale constructor function hote hai uska vo cpital letter hona chaiyeh CreatePencil isme C capital hai















// JO Prototype hai usme  agar tumara constructor function koi field apne prototype par attach karle to uss constructor sai banne walee sabhi new instances yaani ki objects,ke pass wo field automatically chali jaati hai
// ek tarah ki extra meemory or shared memory


// function CreatePencil(name,price,color,company){
//     this.name=name;

//     this.price=price;

//     this.color=color;

//     // this.company=company;


//     this.write=function (text){
//         let h1=document.createElement("h1");

//         h1.textContent=text;

//         h1.style.color=color;

//         document.body.append(h1);
//     }
// }

// CreatePencil.prototype.company="TANDONS";



// let pencil1=new CreatePencil("Natraj",10,"black","natraj");
//let pencil2=new CreatePencil("Natraja",100,"red","net");


// toh company ek fix hai harr baar aaajaegi automcatically ek prototype ban gae hai abh vo
// issai space bachta hai







// classes 




// Class kya hai?

// Class ek blueprint (design) hoti hai
// jisse objects banaye jaate hain.

// 📌 Simple words:

// Class = design
// Object = real item


// 🔹 Real-life Example

// Class → Car

// Object → BMW, Audi, Tesla

// Car class decide karti hai:

// properties → color, speed, model

// methods → drive(), brake()


// Programming Example (JavaScript)
// class Student {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   study() {
//     console.log(`${this.name} is studying`);
//   }
// }

// let s1 = new Student("Tanish", 20);
// s1.study();


// Class ke parts
// 1️⃣ Properties (Data members)
// this.name
// this.age


// 2️⃣ Methods (Functions)
// study()


// 3️⃣ Constructor

// Object create hote hi call hota hai

// Initial values set karta hai

// Object kya hota hai?

// Object class ka instance hota hai.

// let s2 = new Student("Rahul", 21);


// 👉 s2 = real object
// 👉 Student = class





// Code Reusability

// Ek class likho, multiple objects banao


// Encapsulation 🔒

// Data + methods ko ek jagah rakhna











// class CreatePencil{
//     constructor(){

//     }
// }









// extends kya karta hai?

// 👉 Inheritance
// Ek class dusri class ke properties & methods inherit karti hai.




// super kya hota hai?

// 👉 Parent class ko refer karta hai

// Use hota hai:

// Parent constructor call karne ke liye

// Parent methods access karne ke liye






// class Animal {
//   constructor(name) {
//     this.name = name;
//   }

//   speak() {
//     console.log(`${this.name} makes a sound`);
//   }
// }

// class Dog extends Animal {
//   constructor(name, breed) {
//     super(name); // 🔥 parent constructor call
//     this.breed = breed;
//   }

//   speak() {
//     console.log(`${this.name} barks`);
//   }
// }

// let d1 = new Dog("Tommy", "Labrador");

// d1.speak();




//output Tommy barks

















// classical inheritance 
// classes banana and unhe extend kardena



// inheritance -class->class


// prototype inheritance -- object object sasi inherit karta hai



// ek object ahi aap chsaho toh uski saari props/methods ko inherit kara deta ho dusre object main


// let coffee={
//     color:"dark",
//     drink:function(){
//         console.log("gut gut gut")
//     }
// };





// let Arabiata=Object.create(coffee);
//  Arabiata.taste="bitter";
//  Arabiata.drink();
































// SYNC AND ASYNC



// aisa code jo line by line chale hota hai sync code
// aise code jo jab chalne ke liye ready hojao tabh chale toh async






//  ho paramter mai toh vo paramter walaa fnc kheelata hai
// ek function ko agar aap ek aur function bhej de rhe callback



// function kuchhDerBaadChalunga(fnc){
//     setTimeout(fnc,Math.floor(Math.random()*20)*1000);


// }


// kuchhDerBaadChalunga(function(){
//     console.log("hey");
// });



// 🔁 Callback Function kya hota hai?

// 👉 Callback ek function hota hai jo kisi dusre function ko argument ke form me diya jaata hai
// aur baad me call hota hai.

// 📌 One-line definition:

// Function ko function ke andar pass karna = Callback





// Real-life analogy

// Socho tum kisi ko bolte ho:

// “Pehle kaam kar lo, phir mujhe call karna”

// 👉 “phir mujhe call karna” = callback




// function greet(name, callback) {
//   console.log("Hello " + name);
//   callback(); // yahan callback call ho raha hai
// }

// function sayBye() {
//   console.log("Bye!");
// }

// greet("Tanish", sayBye);
// Output:
// txt
// Copy code
// Hello Tanish
// Bye!
// 👉 sayBye ek callback function hai
// 👉 Jo greet ke andar baad me call hua

// Interview Ready Lines

// Callback is a function passed as an argument

// Executed after another function completes

// Used heavily in async JS

// Helps control execution order

// 🎯 One-line yaad rakhne ke liye

// Callback = “baad me call hone wala function”








// callback hell

// function profilelekaraao(username,cb){
//     setTimeout(()=>{
//         console.log(`profile fetched of ${username}`)
//     },2000);
// }

// profilelekaraao("TANISH",function(){})










// 🔹 Callback Hell Definition

// 👉 Jab callbacks ke andar callbacks ke andar callbacks ho jaate hain
// aur code tree / pyramid jaisa dikhne lagta hai
// → usse Callback Hell kehte hain.

// 📌 One-line:

// Nested callbacks = Callback Hell


// setTimeout(() => {
//   console.log("Step 1");

//   setTimeout(() => {
//     console.log("Step 2");

//     setTimeout(() => {
//       console.log("Step 3");

//       setTimeout(() => {
//         console.log("Step 4");
//       }, 1000);

//     }, 1000);

//   }, 1000);

// }, 1000);



// Problems:
// Code read nahi hota

// Debug karna mushkil

// Error handling tough

// Maintenance hard

// Callback Hell kya hota hai?

// 👉 Jab ek async kaam ke andar dusra async kaam,
// uske andar teesra…
// aur code right side ko jhukta hua pyramid ban jaata hai

// 📌 Is situation ko Callback Hell ya Pyramid of Doom kehte hain.



















// ❌ Callback Hell ka main example (Timer)
// setTimeout(() => {
//   console.log("1 second");

//   setTimeout(() => {
//     console.log("2 seconds");

//     setTimeout(() => {
//       console.log("3 seconds");

//       setTimeout(() => {
//         console.log("4 seconds");
//       }, 1000);

//     }, 1000);

//   }, 1000);

// }, 1000);

// 🔍 Explanation:

// Pehle 1 second wait

// Phir uske andar 2nd timeout

// Phir uske andar 3rd

// Har kaam previous ke complete hone par

// 👉 Nested callbacks = callback hell

// ❌ Example 2: User → Posts → Comments (Real-life API style)
// getUser(id, function (user) {
//   getPosts(user.id, function (posts) {
//     getComments(posts[0].id, function (comments) {
//       console.log(comments);
//     });
//   });
// });

// 🔍 Explanation:

// Pehle user lao

// User milne ke baad posts lao

// Post milne ke baad comments lao

// 👉 Real projects me aisa code bahut messy ho jaata hai

// ❌ Example 3: File read (Node.js style)
// fs.readFile("a.txt", function () {
//   fs.readFile("b.txt", function () {
//     fs.readFile("c.txt", function () {
//       console.log("All files read");
//     });
//   });
// });

// 🔍 Explanation:

// File A read

// Uske baad B

// Phir C

// Sab callback ke through

// ❌ Example 4: Login flow
// login(user, function () {
//   getProfile(function () {
//     getSettings(function () {
//       showDashboard();
//     });
//   });
// });

// 🔍 Explanation:

// Login complete

// Profile load

// Settings load

// Dashboard show

// 👉 Sab nested callbacks

// 😵 Callback Hell ke Problems

// ❌ Code unreadable
// ❌ Debug karna mushkil
// ❌ Error handling nightmare
// ❌ Maintain karna hard

// 🧠 One-line yaad rakhne ke liye

// Callback ke andar callback ke andar callback = Callback Hell

// 🎯 Interview Line

// Callback hell is caused by deeply nested asynchronous callbacks, making code hard to read and maintain





















//PROMISES


// 🔹 Promise ke 3 states

// 1️⃣ Pending → kaam chal raha hai
// 2️⃣ Fulfilled (Resolved) → kaam successfully ho gaya
// 3️⃣ Rejected → error aa gaya

// Promise kya hota hai?

// 👉 Promise ek object hota hai jo future me kisi kaam ke complete hone ka result batata hai

// 📌 Simple line:

// “Abhi kaam chal raha hai, baad me result milega” = Promise
// aap ek promise banate ho jo ki do states mein se ek state mai jaa skta hai and wo yaa toh resolve hogha yaa toh reject abh vo kya hogha yeh toh waqt bataega par humein dono ke liee code likhna padhta hai


//promise async hota hai
// res--resolve--then.  
// rej--reject--catch



// let pr=new Promise(function(res,rej){
//     setTimeout(() => {
//         let rn=Math.floor(Math.random()*10);

//         if(rn>5)res("resolved with"+ rn);

//         else rej("rejected with"+rn);
        
//     }, 3000);
// });


// pr.then(function(val){
//     console.log(val);
// }).catch(function(val){
//     console.log(val);
// });







// Callback Hell ❌
//       ↓
// Promises ✅
//       ↓
// async / await ⭐ (best & clean)




// 🧠 Easy analogy (dimaag me baith jaayega)

// Callback → “baad me call kar dena”

// Callback Hell → “baad me call, uske andar aur baad me call 😵”

// Promise → “future ka wada”

// async/await → “ruk jao jab tak kaam complete na ho






// Tumhara Code (clean version)
// let pr = new Promise(function (res, rej) {
//   setTimeout(() => {
//     let rn = Math.floor(Math.random() * 10);

//     if (rn > 5) res("resolved with " + rn);
//     else rej("rejected with " + rn);

//   }, 3000);
// });

// pr.then(function (val) {
//   console.log(val);
// }).catch(function (val) {
//   console.log(val);
// });

// 1️⃣ new Promise(...) kya karta hai?
// let pr = new Promise(function (res, rej) {


// 👉 Yahan Promise object create ho raha hai
// 👉 JS engine 2 functions deta hai:

// res → resolve

// rej → reject

// 📌 Promise abhi PENDING state me hai

// 2️⃣ setTimeout(..., 3000) kyun?
// setTimeout(() => {


// 👉 Ye async kaam simulate kar raha hai
// 👉 3 second baad code chalega

// 📌 Real life me:

// API call

// File read

// Database query

// 3️⃣ Random number generate ho raha hai
// let rn = Math.floor(Math.random() * 10);


// 👉 rn ki value hogi:

// 0 1 2 3 4 5 6 7 8 9

// 4️⃣ Condition check (resolve / reject)
// if (rn > 5) 
//   res("resolved with " + rn);
// else 
//   rej("rejected with " + rn);

// Case 1️⃣ rn > 5

// 👉 Promise FULFILLED / RESOLVED
// 👉 Value pass ho jaati hai: "resolved with 7"

// Case 2️⃣ rn <= 5

// 👉 Promise REJECTED
// 👉 Error value pass hoti hai: "rejected with 3"

// 📌 Promise sirf ek hi baar resolve ya reject hota hai

// 5️⃣ .then() kya karta hai?
// pr.then(function (val) {
//   console.log(val);
// });


// 👉 Jab Promise resolve hota hai
// 👉 .then() ka function run hota hai
// 👉 val me resolve wali value aati hai

// 6️⃣ .catch() kya karta hai?
// .catch(function (val) {
//   console.log(val);
// });


// 👉 Jab Promise reject hota hai
// 👉 .catch() run hota hai
// 👉 val me reject wali value aati hai

// ⏱️ Timeline samjho
// Time = 0 sec   → Promise created (PENDING)
// Time = 3 sec   → random number generated
// rn > 5 ? 
//    YES → then() runs
//    NO  → catch() runs

// 🧪 Possible Outputs
// resolved with 8


// OR

// rejected with 2


// (Output random hai)

// 🧠 Important Points (Interview 🔥)

// Promise has 3 states: pending, fulfilled, rejected

// resolve() → .then()

// reject() → .catch()

// Promise result sirf ek baar set hota hai

// Async kaam ke liye use hota hai

// 🎯 One-line yaad rakhne ke liye

// Promise future ka result deta hai — success ho ya failure

















// let pr = new Promise(function (res, rej) {
//   setTimeout(() => {
//     let rn = Math.floor(Math.random() * 10);

//     if (rn > 5) res("resolved with " + rn);
//     else rej("rejected with " + rn);

//   }, 3000);
// });


// async function abcd() {

//     try{
//         let val=await pr;

//         console.log(val);
//     }
    

//     catch(err){
//         console.log(err);
//     }
// }
// abcd();


// async / await kya hota hai?

// 👉 async / await Promises ko use karne ka sabse clean tareeka hai
// 👉 Ye code ko synchronous jaisa dikhaata hai, but hota asynchronous hi hai

// 📌 One-line:

// async/await = Promises ka clean wrapper
// async function hamesha Promise return karta hai




// 1️⃣ Promise kya kar raha hai?
// let pr = new Promise(function (res, rej) {


// 👉 Ek Promise object ban raha hai
// 👉 Abhi state = PENDING

// Andar kya ho raha hai:
// setTimeout(() => {


// 3 second ka async delay

// let rn = Math.floor(Math.random() * 10);


// Random number: 0–9

// if (rn > 5) res("resolved with " + rn);
// else rej("rejected with " + rn);


// 👉 Condition:

// rn > 5 → Promise RESOLVE

// rn <= 5 → Promise REJECT

// 2️⃣ async function kya hota hai?
// async function abcd() {

// 🔥 VERY IMPORTANT RULE

// async function hamesha Promise return karta hai

// Chahe tum return na bhi likho.

// 3️⃣ await kya karta hai?
// let val = await pr;


// 👉 Matlab:

// “Yahan ruk jao jab tak pr resolve / reject na ho jaaye”

// ⚠️ BUT:

// JS thread block nahi hota

// Sirf is function ke andar execution rukta hai

// 📌 Await:

// Promise resolve hua → value mil jaati hai

// Promise reject hua → error throw hota hai

// 4️⃣ try...catch kyun lagaya?
// try {
//   let val = await pr;
//   console.log(val);
// }
// catch (err) {
//   console.log(err);
// }


// 👉 async/await me:

// then() ki jagah → try

// catch() ki jagah → catch

// Case 1️⃣ Promise resolve hua
// resolved with 8


// → try block chalega

// Case 2️⃣ Promise reject hua
// rejected with 3


// → catch block chalega

// 📌 Agar try/catch nahi hota → ❌ unhandled promise rejection

// 5️⃣ Timeline (time ke hisaab se)
// Time 0 sec  → Promise created (pending)
// Time 0 sec  → abcd() called
// Time 0 sec  → await pr (wait)
// Time 3 sec  → random number generate
//             → resolve OR reject
//             → try OR catch execute

// 🧪 Possible Outputs (random)
// resolved with 7


// OR

// rejected with 2

// 🆚 Same kaam: then/catch vs async/await
// ❌ then/catch
// pr.then(val => {
//   console.log(val);
// }).catch(err => {
//   console.log(err);
// });

// ✅ async/await (better)
// try {
//   let val = await pr;
//   console.log(val);
// } catch (err) {
//   console.log(err);
// }


// ✔ Cleaner
// ✔ Readable
// ✔ Industry standard

// 🔥 Common Rules (Interview GOLD)

// 1️⃣ await sirf async function ke andar
// 2️⃣ async function hamesha Promise return karta hai
// 3️⃣ await Promise ko unwrap karta hai
// 4️⃣ Error handle karne ke liye try/catch
// 5️⃣ async/await internally Promises hi use karta hai

// 🧠 Simple analogy

// Promise → “Kaam future me hoga”

// await → “Yahin ruk jao jab tak kaam complete na ho”

// async → “Is function me await use kar sakte ho”

// 🎯 One-line yaad rakhne ke liye

// Callback hell → Promises → async/await (best & clean)















//fetch promise ke ussai chalta hai

// iss rawdata ko json banana padega 
// rawdata ko .json banado toh readable usme convert hojata hai 



// fetch ("https://randomuser.me/api/")
// .then((raw)=>raw.json())
// .then((data)=>console.log(data.results[0]));


























// IIFE  immediately invoked function expression
// yeh turant chal jaega IIFE ke andar hi use hogha because private hai
// bole toh design pattern hai
// agar modern pattern yaa IIFE mai return laga diaa jaise vo last ,mai 3 line hai toh hum unko bahar access kar skte hai

// let fun=(function(){
    


//     let bankbalance=12000;


//     function checkBalance(){
//         console.log(bankbalance);
//     }


//     function setBalance(val){
//         bankbalance=val;
//     }


//     function withdraw(val){
//         if(val<=bankbalance){
//             bankbalance-=val;
//             console.log(bankbalance);
//         }
//     }

//     return checkBalance;
//     return setBalance;
//     return withdraw;

// })();





// revealing module patern mai 

// same hai but jo differnece mau code mai hai onky 



// let fun=(function(){
    


//     let bankbalance=12000;


//     function checkBalance(){
//         console.log(bankbalance);
//     }


//     function setBalance(val){
//         bankbalance=val;
//     }


//     function withdraw(val){
//         if(val<=bankbalance){
//             bankbalance-=val;
//             console.log(bankbalance);
//         }
//     }

//     check: checkBalance;
//     set: setBalance;
//     draw: withdraw;

// })();
















//factory function pattern ek aisa design pattern hai jisme hum ek simple func likhte hain jo naye objects banakar return karta hai bina class yaa new keyword use kiye


//“Factory function uses closures to maintain private state without using classes.”

// function createProduct(name, price) {
//     let stock = 10; // private variable (closure)

//     return {
//         name,
//         price,

//         checkStock() {
//             console.log(stock);
//         },

//         buy(qty) {
//             if (qty <= stock) {
//                 stock -= qty;
//                 console.log(`${qty} pieces booked - ${stock} pieces left`);
//             } else {
//                 console.error(`We only have ${stock} pieces left.`);
//             }
//         },

//         refill(qty) {
//             stock += qty;
//             console.log(`Refilled the stock - ${stock} pieces now.`);
//         }
//     };
// }

// usage
// let iphone = createProduct("iPhone", 70000);

// iphone.buy(6);
// iphone.checkStock();
// iphone.refill(5);
// iphone.buy(10);


// Factory Function (Simple Definition)

// 👉 Factory function ek normal function hota hai
// jo object bana kar return karta hai.

// Jaise factory me cheezein banti hain
// waise hi ye function objects banata hai 👍


// Socho ek mobile factory hai:

// Input: name, price

// Output: ek mobile object


// Factory Function:

// Factory function creates and returns objects without using the new keyword and allows private data using closures.





// function createBankAccount(name, initialBalance) {
//     let balance = initialBalance; // 🔒 private (closure)

//     return {
//         accountHolder: name,

//         deposit(amount) {
//             balance += amount;
//             console.log(`₹${amount} deposited. Balance: ₹${balance}`);
//         },

//         withdraw(amount) {
//             if (amount <= balance) {
//                 balance -= amount;
//                 console.log(`₹${amount} withdrawn. Balance: ₹${balance}`);
//             } else {
//                 console.log("Insufficient balance");
//             }
//         },

//         checkBalance() {
//             console.log(`Balance is ₹${balance}`);
//         }
//     };
// }



// function createBankAccount(name, initialBalance) {
//     let balance = initialBalance; // 🔒 private (closure)

//     return {
//         accountHolder: name,

//         deposit(amount) {
//             balance += amount;
//             console.log(`₹${amount} deposited. Balance: ₹${balance}`);
//         },

//         withdraw(amount) {
//             if (amount <= balance) {
//                 balance -= amount;
//                 console.log(`₹${amount} withdrawn. Balance: ₹${balance}`);
//             } else {
//                 console.log("Insufficient balance");
//             }
//         },

//         checkBalance() {
//             console.log(`Balance is ₹${balance}`);
//         }
//     };
// }


// let acc1 = createBankAccount("Tanish", 1000);

// acc1.deposit(500);     // ₹1500
// acc1.withdraw(300);    // ₹1200
// acc1.checkBalance();   // ₹1200



// Important Baat (EXAM / INTERVIEW)

// ❌ Direct access nahi milega:

// console.log(acc1.balance); // undefined ❌


// ✔ Sirf methods ke through:

// acc1.checkBalance(); // ✅


// 👉 Ye hi closure + factory function ka magic hai



// 🔧 Factory Function (Simple Definition)

// 👉 Factory function ek normal function hota hai
// jo object bana kar return karta hai.

// Jaise factory me cheezein banti hain
// waise hi ye function objects banata hai 👍

// 📦 Example (Real Life)

// Socho ek mobile factory hai:

// Input: name, price

// Output: ek mobile object

// 🧪 JavaScript Example
// function createProduct(name, price) {
//     return {
//         name: name,
//         price: price
//     };
// }

// let p1 = createProduct("iPhone", 70000);
// let p2 = createProduct("Samsung", 50000);

// console.log(p1);
// console.log(p2);


// 👉 createProduct = factory function
// 👉 p1, p2 = factory se bane products




























// // debouncing aap koi function 
// ⏱️ Debouncing kya hota hai?
// 📌 One-line definition

// Debouncing ek technique hai jisme hum kisi function ko tabhi run karte hain jab user ka action kuch time ke liye ruk jaaye.

// Matlab:

// User bar-bar event fire kar raha hai ❌

// Function sirf last time chale ✅

// 🧠 Real Life Example (Best)
// 🔘 Lift Button

// Agar lift ke button ko 10 baar fast dabao:

// Lift 10 baar nahi aati

// Lift ek baar aati hai (last press ke baad)

// 👉 Ye hi debouncing hai

// ❌ Problem (Without Debounce)

// Example: Search box

// User type karta:

// c → ca → cat → cats


// Agar debounce nahi:

// API call 4 baar ❌

// ✅ With Debounce

// User rukta 300ms
// Sirf 1 API call:

// cats ✅

// 🧪 Simple Debounce Code
// function debounce(fn, delay) {
//     let timer;

//     return function (...args) {
//         clearTimeout(timer);

//         timer = setTimeout(() => {
//             fn.apply(this, args);
//         }, delay);
//     };
// }

// 🔧 Use Example (Search Box)
// HTML
// <input type="text" id="search" placeholder="Search..." />

// JS
// function searchApi(query) {
//     console.log("API call for:", query);
// }

// const debouncedSearch = debounce(searchApi, 500);

// document.getElementById("search").addEventListener("input", (e) => {
//     debouncedSearch(e.target.value);
// });

// 🧠 Line-by-Line Samjho

// timer → previous call ka time yaad rakhta hai

// clearTimeout(timer) → purana call cancel

// setTimeout() → naya call schedule

// User rukta → function execute

// 👉 Closure use ho raha hai (timer yaad reh raha)

// 🧑‍💻 Real Life Use Cases
// ✅ 1. Search Suggestions (Most Common)

// Amazon

// Google

// Flipkart

// ✅ 2. Window Resize
// window.addEventListener("resize", debounce(() => {
//     console.log("Resize done");
// }, 300));

// ✅ 3. Form Validation

// User typing email

// Validation sirf rukne ke baad

// ✅ 4. Button Click Spam Prevention

// Payment button

// OTP resend

// 🆚 Debounce vs Throttle (Interview Favorite)
// Debounce	Throttle
// Last event only	Fixed interval
// Typing	Scrolling
// API calls	Scroll position
// User rukta tab	Regular gap
// 📌 Interview Answer (Perfect)

// Debouncing is a technique to delay function execution until a certain time has passed since the last event, preventing unnecessary function calls.

// 🔥 Bonus (One-Line Code)
// const debouncedFn = debounce(() => console.log("Done"), 300);










// Pehle ek baat clear karo

// 👉 Debounce = rukne ke baad
// 👉 Throttle = chalti cheez ko limit

// Ab sirf THROTTLING pe focus 👇

// 🚿 Throttling ko 1 line me samajh

// Chahe event 100 baar aaye, function fixed time me sirf 1 baar chalega.

// 🧠 Real Life (Best Example)
// 🛗 Lift Example

// Lift me ho:

// Button ko 10 baar fast dabaya ❌❌❌❌

// Lift har 2 second me ek hi request leti ✅

// 👉 Lift bolti:

// “Ruk bhai, 2 second me sirf ek request”

// 💥 YE HI THROTTLING HAI

// ❌ Bina Throttle (Problem)

// Scroll karte ho:

// Scroll → function → function → function → 1000 times ❌


// Laptop bole:
// 🥵🥵🥵

// ✅ Throttle ke saath (Solution)
// Scroll ho raha hai
// Function har 500ms me sirf 1 baar chalega ✅

// 🔥 Ab Code ko bhi SIMPLEST bana dete hain
// 🧪 Throttle Code (No Date.now)
// function throttle(fn, delay) {
//     let allow = true;

//     return function () {
//         if (!allow) return;

//         fn();
//         allow = false;

//         setTimeout(() => {
//             allow = true;
//         }, delay);
//     };
// }

// 🧠 Isko bol ke samajh

// allow = true → haan chal sakta hai

// function chala → allow = false

// delay tak koi bhi call ignore

// delay khatam → fir allow = true

// 🧪 Use Example
// function handleScroll() {
//     console.log("Scroll hua");
// }

// window.addEventListener(
//     "scroll",
//     throttle(handleScroll, 1000)
// );

// Matlab:

// Scroll kitna bhi karo

// "Scroll hua" 1 second me sirf ek baar

// 🧠 Ek aur REAL example
// 🔘 Like Button

// User fast fast click kare:

// ❌ Bina throttle:

// Like
// Like
// Like
// Like (4 API calls)


// ✅ Throttle:

// Like (1 call)
// Next call after 1 sec

// 🧠 Ab Compare (Ultra Easy)
// Situation	Kya Use
// Typing rukne ke baad	Debounce
// Scroll / resize	Throttle
// Button spam	Throttle
// 🧠 Ek Line Yaad Rakh

// 👉 Throttle = chalti cheez ko control
// 👉 Debounce = rukne ka wait














// throttle means interval par chalunga 


// THROTTLE = SPEED LIMIT 🚦

// 👉 Socho road par rule hai:
// “1 second me sirf 1 gaadi ja sakti hai”

// Chahe:

// 100 gaadi aaye ❌

// Rule nahi tootega ✅

// 👉 Ye hi throttling hai

// 📌 One-Line Definition (Yaad rakh)

// Throttle ka matlab: fixed time me function sirf ek baar chalega, chahe event kitni bhi baar aaye.

// 🧪 Sabse Chhota Throttle Code (Beginner Friendly)
// function throttle(fn, delay) {
//     let canRun = true;

//     return function () {
//         if (!canRun) return;

//         fn();
//         canRun = false;

//         setTimeout(() => {
//             canRun = true;
//         }, delay);
//     };
// }

// 🧠 Isko Bol-Bol Ke Samjho

// canRun = true → function chal sakta hai ✅

// function chala → canRun = false ❌

// delay tak sab calls ignore

// delay ke baad → fir allow ✅

// 🧪 Use Example (Scroll)
// function onScroll() {
//     console.log("Scroll event");
// }

// window.addEventListener(
//     "scroll",
//     throttle(onScroll, 1000)
// );

// Matlab:

// Scroll kitna bhi karo

// Console me 1 second me sirf ek baar print

// 🧠 Real Life Examples
// 🖱 Scroll

// Infinite scroll

// Lazy loading images

// 🔘 Button

// Like / Pay / OTP button

// Spam click rokna

// 🪟 Resize

// Window resize event

// ❌ Without Throttle
// Scroll → 1000 function calls ❌

// ✅ With Throttle
// Scroll → 1 call per second ✅

// 🆚 Sirf ek line me Difference

// 👉 Throttle: “chal raha hai, par limit me”
// 👉 Debounce: “ruk ja, phir chal”

// 🎯 Interview One-Liner

// Throttling ensures a function executes at most once in a given time interval.


















// Lazy Loading Images ko bilkul basic + real-life + code ke saath samjhte hain.

// 🖼️ Lazy Loading Images kya hota hai?

// Images tab load hoti hain jab wo screen ke paas aati hain, pehle nahi.

// 🧠 Real Life Example

// Socho ek book hai:

// Tum page-1 padh rahe ho

// Page-100 ka content abhi load karna bekaar ❌

// 👉 Jab page-100 aaye tab hi padho ✅
// Ye hi lazy loading hai

// ❌ Without Lazy Loading (Problem)

// Page load hote hi 100 images download ❌

// Website slow

// Mobile data waste

// Bad performance

// ✅ With Lazy Loading (Solution)

// Pehle sirf visible images

// Scroll karo → neeche wali images load

// Fast website 🚀

// 🧪 Sabse Easy Way (HTML only)
// <img src="photo.jpg" loading="lazy" alt="image">

// ✅ Browser kya karta hai?

// Image tab load karega

// Jab wo screen ke paas aaye

// 👉 Zero JavaScript, modern browsers me kaam karta hai

// 🔥 Real Projects me (JavaScript way)
// 📌 Method: Intersection Observer (BEST)
// <img data-src="img1.jpg" class="lazy">
// <img data-src="img2.jpg" class="lazy">

// const images = document.querySelectorAll(".lazy");

// const observer = new IntersectionObserver((entries, obs) => {
//     entries.forEach(entry => {
//         if (entry.isIntersecting) {
//             const img = entry.target;
//             img.src = img.dataset.src;
//             img.classList.remove("lazy");
//             obs.unobserve(img);
//         }
//     });
// });

// images.forEach(img => observer.observe(img));

// 🧠 Simple Samjho

// Browser check karta:
// image screen me aayi?

// Haan → src set

// Load ho gayi ✅

// Observer hata diya

// 🧠 Lazy Loading + Throttle (Old School)

// Agar IntersectionObserver available na ho:

// window.addEventListener("scroll", throttle(() => {
//     document.querySelectorAll("img[data-src]").forEach(img => {
//         if (img.getBoundingClientRect().top < window.innerHeight) {
//             img.src = img.dataset.src;
//             img.removeAttribute("data-src");
//         }
//     });
// }, 300));


// 👉 Yahan throttle isliye:

// Scroll 1000 baar fire hota

// Function limit me chale

// 🧑‍💻 Real Life Use Cases

// ✅ Instagram feed
// ✅ Amazon product list
// ✅ Infinite scroll pages
// ✅ Blogs with images
// ✅ Portfolio websites

// 🆚 Lazy Loading vs Normal Loading
// Normal	Lazy
// Sab load ek saath	Load jab needed
// Slow page	Fast page
// Data waste	Data save
// 🎯 Interview One-Liner

// Lazy loading is a performance optimization technique where images are loaded only when they enter the viewport.

// 🧠 Yaad Rakhne ka Shortcut

// Lazy loading = images late se

// Throttle = scroll control

// IntersectionObserver = best solution













