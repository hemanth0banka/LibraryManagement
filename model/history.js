const {DataTypes} = require('sequelize')
const sequelize = require('../util/db.js')
const history = sequelize.define('history',{
    id : {
        type : DataTypes.INTEGER,
        primaryKey : true
    },
    bookName : {
        type : DataTypes.STRING,
        allowNull : false
    },
    fine : {
        type : DataTypes.INTEGER,
        allowNull : false
    }
})
module.exports = history