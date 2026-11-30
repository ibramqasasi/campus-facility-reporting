const executeQuery = require('../utils/execute-query');
const insertData = require('../utils/insert-data');
const updateData = require('../utils/update-data');
const deleteData = require('../utils/delete-data');

class ModelReport {
    static async getAll() {
        return executeQuery(`
            SELECT r.*, f.name AS facility_name, f.location AS facility_location 
            FROM reports r 
            LEFT JOIN facilities f ON r.facility_id = f.id 
            ORDER BY r.created_at DESC
        `);
    }

    static async getById(id) {
        return executeQuery(`
            SELECT r.*, f.name AS facility_name, f.location AS facility_location 
            FROM reports r 
            LEFT JOIN facilities f ON r.facility_id = f.id 
            WHERE r.id = $1
        `, [id]);
    }

    static async getByReporterId(reporterId) {
        return executeQuery(`
            SELECT r.*, f.name AS facility_name, f.location AS facility_location 
            FROM reports r 
            LEFT JOIN facilities f ON r.facility_id = f.id 
            WHERE r.reporter_id = $1
            ORDER BY r.created_at DESC
        `, [reporterId]);
    }

    static async storeData(data) {
        return insertData('reports', data);
    }

    static async updateData(id, data) {
        return updateData('reports', id, data);
    }

    static async deleteData(id) {
        return deleteData('reports', id);
    }
}

module.exports = ModelReport;
