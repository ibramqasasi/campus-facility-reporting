const connection = require('../config/database')

async function updateData(table, id, data){
    const columns = Object.keys(data)
    const values = Object.values(data)

    if(columns.length === 0){
        throw new Error('Data tidak boleh kosong!')
    }

    const placeholders = columns.map(
        (_, index) => `$${index+1}`
    )

    const query = `
        UPDATE ${table} 
        SET ${columns.map((col, index) => 
            `${col} = ${placeholders[index]}`).join(', ')}
        WHERE id = $${columns.length + 1}
        RETURNING *
    `

    const result = await connection.query(query, [...values, id])
    return result.rows
}
module.exports = updateData