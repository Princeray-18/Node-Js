 const app =require ('http');
  const server =app.createServer((req,res)=>{
    res.write("hii guys")
    res.end();

  });
  server.listen(5000,()=>{
    console.log("server is runing on port 5000")
  });
