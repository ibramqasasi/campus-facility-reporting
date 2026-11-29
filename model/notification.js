const executeQuery = require('../utils/execute-query')
const insertData = require('../utils/insert-data')
const updateData = require('../utils/update-data')
const deleteData = require('../utils/delete-data')

class ModelNotification{
    static async getAll(){
        return executeQuery('SELECT * FROM notifications')
    }
    static async getById(id){
        return executeQuery('SELECT * FROM notifications WHERE id = $1', [id])
    }
    static async storeData(data){
        return insertData('notifications', data)
    }
    static async updateData(id, data){
        return updateData('notifications', id, data)
    }
    static async deleteData(id){
        return deleteData('notifications', id)
    }
}
module.exports = ModelNotification