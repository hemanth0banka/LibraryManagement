const express = require('express')
const route = express.Router()
const history = require('../model/history.js')
route.get('/',async (req,res)=>{
    try
    {
        let r = await history.findAll()
        res.status(200).json(r)
    }
    catch(e)
    {
        console.log(e)
    }
})              
route.post('/',async (req,res)=>{
    try
    {
        let {id,bookName,fine} = req.body
        let r = await history.create({id : id,bookName : bookName,fine : fine})
        res.status(201).json(r)
    }
    catch(e)
    {
        console.log(e)
    }
})
module.exports = route