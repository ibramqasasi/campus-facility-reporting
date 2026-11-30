const ModelReport = require('../models/report');
const ModelFacility = require('../models/facility');
const sendResponse = require('../utils/response-api');
const { PriorityContext, ReportSubject } = require('../patterns');

const reportSubject = ReportSubject.createDefault();

class ReportController {
    static async index(req, res, next) {
        try {
            const rows = await ModelReport.getAll();
            return sendResponse(res, 200, rows);
        } catch (err) {
            next(err);
        }
    }

    static async show(req, res, next) {
        try {
            const id = req.params.id;
            const rows = await ModelReport.getById(id);

            if (rows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found');
            }

            return sendResponse(res, 200, rows[0]);
        } catch (err) {
            next(err);
        }
    }

    static async store(req, res, next) {
        try {
            const { facility_id, title, description, severity, is_emergency } = req.body;

            if (!facility_id || !title || !description) {
                return sendResponse(res, 400, null, 'facility_id, title, and description are required');
            }

            let facilityName = '';
            const facilityRows = await ModelFacility.getById(facility_id);
            if (facilityRows.length > 0) {
                facilityName = facilityRows[0].name;
            }

            // Strategy Pattern: evaluasi prioritas dan SLA secara dinamis
            const strategy = PriorityContext.resolveStrategy({
                facilityName,
                description,
                severity,
                isEmergency: Boolean(is_emergency)
            });

            const priorityContext = new PriorityContext(strategy);
            const evaluation = priorityContext.evaluate({ severity, facilityName, description });

            const data = {
                reporter_id: req.user.id,
                facility_id,
                title,
                description,
                priority: evaluation.priority,
                status: 'submitted'
            };

            const rows = await ModelReport.storeData(data);
            const createdReport = rows[0];

            // Observer Pattern: notifikasi saat laporan baru dibuat
            const observerNotifications = await reportSubject.notifyReportCreated(
                { ...createdReport, reporter_email: req.user.email },
                req.user.id
            );

            return sendResponse(
                res,
                201,
                {
                    report: createdReport,
                    assessment: {
                        strategyUsed: evaluation.strategyUsed,
                        calculatedPriority: evaluation.priority,
                        sla: evaluation.sla
                    },
                    dispatchedObservers: observerNotifications
                },
                'Report created successfully with calculated priority and observers notified'
            );
        } catch (err) {
            next(err);
        }
    }

    static async updateStatus(req, res, next) {
        try {
            const id = req.params.id;
            const { status, notes } = req.body;

            const validStatuses = ['submitted', 'verified', 'in_progress', 'resolved', 'rejected'];
            if (!status || !validStatuses.includes(status)) {
                return sendResponse(
                    res,
                    400,
                    null,
                    `Invalid status. Valid values are: ${validStatuses.join(', ')}`
                );
            }

            const existingRows = await ModelReport.getById(id);
            if (existingRows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found');
            }

            const existingReport = existingRows[0];
            const oldStatus = existingReport.status;

            const updatedRows = await ModelReport.updateData(id, {
                status,
                updated_at: new Date()
            });

            const updatedReport = updatedRows[0];

            // Observer Pattern: memicu notifikasi otomatis dan riwayat perubahan status
            const observerResults = await reportSubject.notifyStatusChanged(
                { ...updatedReport, reporter_email: req.user.email },
                oldStatus,
                status,
                req.user.id,
                notes
            );

            return sendResponse(
                res,
                200,
                {
                    report: updatedReport,
                    statusChange: {
                        from: oldStatus,
                        to: status,
                        changedBy: req.user.id,
                        notes: notes || null
                    },
                    dispatchedObservers: observerResults
                },
                'Report status updated successfully and all observers notified'
            );
        } catch (err) {
            next(err);
        }
    }

    static async update(req, res, next) {
        try {
            const id = req.params.id;
            const { title, description, facility_id, priority } = req.body;

            const data = {};

            if (title !== undefined) data.title = title;
            if (description !== undefined) data.description = description;
            if (facility_id !== undefined) data.facility_id = facility_id;
            if (priority !== undefined) data.priority = priority;

            data.updated_at = new Date();

            const rows = await ModelReport.updateData(id, data);

            if (rows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found');
            }

            return sendResponse(res, 200, rows[0]);
        } catch (err) {
            next(err);
        }
    }

    static async delete(req, res, next) {
        try {
            const id = req.params.id;
            const rows = await ModelReport.deleteData(id);

            if (rows.length === 0) {
                return sendResponse(res, 404, null, 'Report not found');
            }

            return sendResponse(
                res,
                200,
                null,
                'Report deleted successfully'
            );
        } catch (err) {
            next(err);
        }
    }
}

module.exports = ReportController;
