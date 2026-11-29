const executeQuery = require('../utils/execute-query')
const insertData = require('../utils/insert-data')
const updateData = require('../utils/update-data')
const deleteData = require('../utils/delete-data')

class ModelFacility{
    static async getAll(){
        return executeQuery('SELECT * FROM facilities')
    }
    static async getById(id){
        return executeQuery('SELECT * FROM facilities WHERE id = $1', [id])
    }
    static async storeData(data){
        return insertData('facilities', data)
    }
    static async updateData(id, data){
        return updateData('facilities', id, data)
    }
    static async deleteData(id){
        return deleteData('facilities', id)
    }
}
module.exports = ModelFacility