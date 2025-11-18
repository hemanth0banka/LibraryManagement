const express = require('express')
const route = express.Router()
const active = require('../model/active.js')
route.get('/',async (req,res)=>{
    try
    {
        let r = await active.findAll()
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
        let {bookName} = req.body
        let r = await active.create({bookName : bookName})
        res.status(201).json(r)
    }
    catch(e)
    {
        console.log(e)
    }
})
route.delete('/:id',async (req,res)=>{
    try
    {
        let {id} = req.params
        let r = await active.destroy({
            where : {
                id : id
            }
        })
        res.status(200).send(r)
    }
    catch(e)
    {
        console.log(e)
    }
})
module.exports = route