const executeQuery = require('../utils/execute-query');
const insertData = require('../utils/insert-data');
const updateData = require('../utils/update-data');
const deleteData = require('../utils/delete-data');

class ModelReportStatusHistory {
    static async getAll() {
        return executeQuery('SELECT * FROM report_status_history ORDER BY created_at DESC');
    }

    static async getById(id) {
        return executeQuery('SELECT * FROM report_status_history WHERE id = $1', [id]);
    }

    static async getByReportId(reportId) {
        return executeQuery(`
            SELECT h.*, p.full_name AS changed_by_name 
            FROM report_status_history h
            LEFT JOIN profiles p ON h.changed_by = p.id
            WHERE h.report_id = $1
            ORDER BY h.created_at ASC
        `, [reportId]);
    }

    static async storeData(data) {
        return insertData('report_status_history', data);
    }

    static async updateData(id, data) {
        return updateData('report_status_history', id, data);
    }

    static async deleteData(id) {
        return deleteData('report_status_history', id);
    }
}

module.exports = ModelReportStatusHistory;
