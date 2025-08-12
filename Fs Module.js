//synchronous
const fs= require('fs')
fs.writeFile('hello.txt','hello arya',
(err)=>{
    if(err) throw err
    console.log('file created')
})
fs.appendFile('hello.txt',"\nNamaste Students!",
    (err)=>{
    if(err) throw err
    console.log('new line added')
})

//read
fs.readFile('hello.txt',"utf8", (err,data)=>{
    console.log(data)
})

//delete
// fs.unlink('hello.txt',(err,data)=>{
//     console.log("file deleted")
// })