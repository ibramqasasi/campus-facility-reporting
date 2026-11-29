const connection = require('../config/database')

async function insertData(table, data){
    const columns = Object.keys(data)
    const values = Object.values(data)

    if(columns.length === 0){
        throw new Error('Data tidak boleh kosong!')
    }

    const placeholders = columns.map(
        (_, index) => `$${index+1}`
    )

    const query = `
        INSERT INTO ${table} (${columns.join(', ')})
        VALUES (${placeholders.join(', ')})
        RETURNING *
    `

    const result = await connection.query(query, values)
    return result.rows
}
module.exports = insertData