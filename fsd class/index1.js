const http=require('http');
const myserver=http. createServer((req,res)=>{
    console.log("First request from TANISH");
    console.log(req.headers);
    res.end("Hello from TANISH");
});
myserver.listen(8000,()=>(
    console.log("Server is listening on port 8000")));