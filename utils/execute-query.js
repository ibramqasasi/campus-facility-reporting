const connection = require('../config/database')

async function executeQuery(query, params = []) {
    const result = await connection.query(query, params);
    return result.rows;
}

module.exports = executeQuery