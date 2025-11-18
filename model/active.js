const {DataTypes} = require('sequelize')
const sequelize = require('../util/db.js')
const active = sequelize.define('active',{
    id : {
        type : DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey : true
    },
    bookName : {
        type : DataTypes.STRING,
        allowNull : false
    }
})
module.exports = active