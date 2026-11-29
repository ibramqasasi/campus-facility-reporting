const connection = require('../config/database')

async function deleteData(table, id){
    const query = `
        DELETE FROM ${table} 
        WHERE id = $1
        RETURNING *
    `

    const result = await connection.query(query, [id])
    return result.rows
}
module.exports = deleteData