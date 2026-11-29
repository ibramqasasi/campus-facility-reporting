const executeQuery = require('../utils/execute-query')
const insertData = require('../utils/insert-data')
const updateData = require('../utils/update-data')
const deleteData = require('../utils/delete-data')

class ModelReport{
    static async getAll(){
        return executeQuery('SELECT * FROM reports')
    }
    static async getById(id){
        return executeQuery('SELECT * FROM reports WHERE id = $1', [id])
    }
    static async storeData(data){
        return insertData('reports', data)
    }
    static async updateData(id, data){
        return updateData('reports', id, data)
    }
    static async deleteData(id){
        return deleteData('reports', id)
    }
}
module.exports = ModelReport