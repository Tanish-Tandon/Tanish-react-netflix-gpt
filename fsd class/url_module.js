const url=require('url');

const requrl='http://www.example.com:8080/user?Country=INDIA&city=kanpur';

const urlObj=url.parse(requrl,true);

console.log(urlObj.host);
console.log(urlObj.pathname)
console.log(urlObj.search)

const qrydata = urlObj.query;
console.log(qrydata)

console.log(qrydata.country);
console.log(qrydata.city);

