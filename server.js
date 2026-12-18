//get method,data read 
//post method,new data create
//put method,update data
//patch method,partial update data 

import http from 'http'
//handle the request and send the response
const server = http.createServer((req,res)=>{
   // res.statusCode = 200
   // res.setHeader("Content-Type","text/plain")
   //res.setheader("Content-Type","application/json")//for json
   //res.setheadet("Content-Type","text/html")//for html
   res.writeHead(200,{'Content-Type':"text/plain"})
    res.end("welcome home")
})
 server.listen(3000,()=>{
    console.log("server is running")
 })
 //.http://localhost:3000/

