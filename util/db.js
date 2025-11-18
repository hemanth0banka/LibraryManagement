const {Sequelize} = require('sequelize')
const sequelize = new Sequelize('books','root','1234',{
    host : '127.0.0.1',
    dialect : 'mysql'
});
(async ()=>{
    try
    {
        sequelize.authenticate()
    }
    catch(e)
    {
        console.log(e)
    }
})()
module.exports = sequelize