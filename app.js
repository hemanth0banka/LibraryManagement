const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const active = require('./route/active.js')
const history = require('./route/history.js')
const sequelize = require('./util/db.js')
const port = 1000;
app.use(express.json())
app.use(cors())
app.use(express.static(path.join(__dirname,'./public')))
app.get('/',(req,res)=>{
    res.status(200).sendFile(path.join(__dirname,'./public','/index.html'))
})
app.use('/active',active)
app.use('/history',history)
sequelize.sync({alter : true}).then(()=>{
    app.listen(port,()=>{
    console.log(`listening at 127.0.0.1:${port}`)
})}).catch(e=>console.log(e))