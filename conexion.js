
const { Sequelize } = require('sequelize');

const citaModelo = require('./models/cita');

const conexion = new Sequelize('Barberia','root','ggxd12.com',{
        host: 'localhost',
        port: 3306,
        dialect: 'mysql',
        dialectOptions:{
            ssl:{
                 minVersion:'TLSv1.2',
                rejectUnauthorized:true
            }
        }
    }
);

const Cita = citaModelo(conexion);

conexion.authenticate()
    .then(() => {
        console.log('Conexion exitosa a MySQL');
    })
    .catch((error) => {
        console.error('Error al conectar:', error);
    });

module.exports = { conexion, Cita };
