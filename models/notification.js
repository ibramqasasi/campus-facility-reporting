const executeQuery = require('../utils/execute-query');
const insertData = require('../utils/insert-data');
const updateData = require('../utils/update-data');
const deleteData = require('../utils/delete-data');

class ModelNotification {
    static async getAll() {
        return executeQuery('SELECT * FROM notifications ORDER BY created_at DESC');
    }

    static async getById(id) {
        return executeQuery('SELECT * FROM notifications WHERE id = $1', [id]);
    }

    static async getByUserId(userId) {
        return executeQuery(
            'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC',
            [userId]
        );
    }

    static async markAsRead(id, userId) {
        return executeQuery(
            'UPDATE notifications SET is_read = true WHERE id = $1 AND user_id = $2 RETURNING *',
            [id, userId]
        );
    }

    static async markAllAsRead(userId) {
        return executeQuery(
            'UPDATE notifications SET is_read = true WHERE user_id = $1 RETURNING *',
            [userId]
        );
    }

    static async storeData(data) {
        return insertData('notifications', data);
    }

    static async updateData(id, data) {
        return updateData('notifications', id, data);
    }

    static async deleteData(id) {
        return deleteData('notifications', id);
    }
}

module.exports = ModelNotification;
