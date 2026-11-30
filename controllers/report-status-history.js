const ModelReportStatusHistory = require('../models/report-status-history');
const sendResponse = require('../utils/response-api');

class ReportStatusHistoryController {
    static async index(req, res, next) {
        try {
            const rows = await ModelReportStatusHistory.getAll();
            return sendResponse(res, 200, rows, 'Status history retrieved successfully');
        } catch (err) {
            next(err);
        }
    }

    static async getByReport(req, res, next) {
        try {
            const reportId = req.params.reportId;
            const rows = await ModelReportStatusHistory.getByReportId(reportId);
            return sendResponse(
                res,
                200,
                rows,
                `Timeline status history for report ${reportId} retrieved successfully`
            );
        } catch (err) {
            next(err);
        }
    }

    static async show(req, res, next) {
        try {
            const id = req.params.id;
            const rows = await ModelReportStatusHistory.getById(id);

            if (rows.length === 0) {
                return sendResponse(res, 404, null, 'Status history entry not found');
            }

            return sendResponse(res, 200, rows[0]);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = ReportStatusHistoryController;
