const Observer = require('./Observer');

class EmailNotificationObserver extends Observer {
    async update(eventData = {}) {
        const { event, report, oldStatus, newStatus } = eventData;
        if (!report) {
            return null;
        }

        const emailPayload = {
            to: report.reporter_email || `user-${report.reporter_id}@campus.ac.id`,
            subject: `[Sarpras Kampus] Pembaruan Laporan: ${report.title}`,
            event: event,
            timestamp: new Date().toISOString(),
            details: {
                reportId: report.id,
                title: report.title,
                status: newStatus || report.status,
                oldStatus: oldStatus || null
            }
        };

        // Simulasi pengiriman email asinkron
        console.log(`[EmailNotificationObserver] Email dispatched to ${emailPayload.to}: "${emailPayload.subject}" (Status: ${emailPayload.details.status})`);
        
        return {
            delivered: true,
            recipient: emailPayload.to,
            subject: emailPayload.subject
        };
    }
}

module.exports = EmailNotificationObserver;
