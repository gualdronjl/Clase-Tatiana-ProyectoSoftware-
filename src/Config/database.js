/**vamos a crear una variable para conectame con la DB.**/
const mongoose = require('mongoose');

/**configuracion de la DB utilizando mongoose
 * conexion a la base de datos MongoDB
 * aplicar singleton pattern para la conexion
 */

class Database {
    constructor() {
        this.connect();

    }
    async connect() {
        try {
            const options = {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            };
            this.connection = await mongoose.connect(
                process.env.MONGODB_URI, options
            );

            console.log('Conexión a la base de datos exitosa');

            /**Manejo de eventos de la conexion */
            mongoose.connection.on('error', (err) => {
                console.error('Error en la conexión a la base de datos:', err);
            });
            mongoose.connection.on('disconnected', () => {
                console.warn('Desconectado de la base de datos');
            });
            return this.connection;
        } catch (error) {
            console.error('Error al conectar a la base de datos:', error);
        }
    }

    async disconnect() {
        if (this.connection) {
            await mongoose.disconnect();
            console.log('Desconectado de la base de datos');
        }
    }
}
module.exports = new Database();

