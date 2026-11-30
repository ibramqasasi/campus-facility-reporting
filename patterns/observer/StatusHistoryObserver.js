const Observer = require('./Observer');
const ModelReportStatusHistory = require('../../models/report-status-history');

class StatusHistoryObserver extends Observer {
    async update(eventData = {}) {
        const { event, report, oldStatus, newStatus, changedBy, notes } = eventData;
        if (!report || !report.id) {
            return null;
        }

        let historyRecord = null;

        if (event === 'REPORT_CREATED') {
            historyRecord = {
                report_id: report.id,
                changed_by: changedBy || report.reporter_id,
                old_status: null,
                new_status: report.status || 'submitted',
                notes: notes || 'Laporan kerusakan fasilitas berhasil dibuat.'
            };
        } else if (event === 'STATUS_CHANGED' && newStatus) {
            historyRecord = {
                report_id: report.id,
                changed_by: changedBy || null,
                old_status: oldStatus || null,
                new_status: newStatus,
                notes: notes || `Status diubah dari ${oldStatus} menjadi ${newStatus}.`
            };
        }

        if (historyRecord) {
            const result = await ModelReportStatusHistory.storeData(historyRecord);
            return result[0];
        }

        return null;
    }
}

module.exports = StatusHistoryObserver;
