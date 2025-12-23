// console.log("chai aur chai ");

const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/youtube', (req,res)=>{
    res.send('tufailahmad89')
})
app.get('/run',(req, res) => {
    res.send('<h1>please login at chai aur chai </h1>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

console.log("chai aur chai ");


