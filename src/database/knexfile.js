const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../graphql/typeDefs/.env') });
module.exports = {
    client: 'mysql2',
    connection: {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_DATABASE
    }
};