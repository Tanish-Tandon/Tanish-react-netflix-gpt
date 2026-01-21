const http=require('http')

const server=http.createServer((req,res)=>{
    console.log(req);

    res.end("HELLO FROM NODE JS SERVER");
});

server.listen(5300);

