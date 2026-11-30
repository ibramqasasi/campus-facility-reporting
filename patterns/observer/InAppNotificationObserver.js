const Observer = require('./Observer');
const ModelNotification = require('../../models/notification');

class InAppNotificationObserver extends Observer {
    async update(eventData = {}) {
        const { event, report, oldStatus, newStatus } = eventData;
        if (!report || !report.reporter_id) {
            return null;
        }

        let message = '';
        if (event === 'REPORT_CREATED') {
            message = `Laporan kerusakan "${report.title}" berhasil dibuat dengan prioritas ${report.priority || 'standard'}.`;
        } else if (event === 'STATUS_CHANGED') {
            message = `Status laporan "${report.title}" telah diubah dari "${oldStatus}" menjadi "${newStatus}".`;
        } else {
            message = `Ada pembaruan pada laporan kerusakan "${report.title}".`;
        }

        const notificationData = {
            user_id: report.reporter_id,
            report_id: report.id,
            message,
            is_read: false
        };

        const result = await ModelNotification.storeData(notificationData);
        return result[0];
    }
}

module.exports = InAppNotificationObserver;
