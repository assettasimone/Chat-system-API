const express = require('express')
const app = express()
const PORT =  3000


app.get('/',(req,res)=>{

res.send('server online')
})







app.listen(PORT,()=>{
console.log(`server listen at http://localhost:${PORT}`)
})

