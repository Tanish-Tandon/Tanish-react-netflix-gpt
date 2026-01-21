const http=require('http');
const url=require('url');
const fs=require('fs');

const server=http.createServer(function(req,res){
    const urlObj=url.parse(req.url,true);
  const filename = "." + urlObj.pathname;

    fs.readFile(filename,function(err,data){
        if(err){
            return res.end("404 Not found");

        }

        res.write(data);
        res.end();
    })
})

server.listen(8020,()=>{
    console.log("SERVER IS RUNNING");
})