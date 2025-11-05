const { Sequelize, DataTypes } = require("sequelize");


const database =  new Sequelize("Nevastuicile_rock", "root", "parolasisc000", {
  dialect: "mysql",
  host: "localhost",
  define: {
    charset: "utf8",
    collate: "utf8_general_ci",
    timestamp: true,
  },
})

const Feedbackmodel =database.define("Feedback",
    {
        id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
    },
    prenume: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    nume:{
        type: DataTypes.STRING,
        ///allowNull: false,
    },
    email:{
        type: DataTypes.STRING,
       /// allowNull: false,
    },
    nota:{
        type: DataTypes.INTEGER,
       /// allowNull: false,
    },
    trupe:{
        type: DataTypes.STRING,
       /// allowNull: false,
    },
    pozitiv:{
        type: DataTypes.STRING,
       /// allowNull: false,
    },
    negativ:{
        type: DataTypes.STRING,
       /// allowNull: false,
    },
    sugestii:{
        type: DataTypes.STRING,
       /// allowNull: false,
    }
    });

    module.exports = {
    database,
    Feedbackmodel,
    };
