const Subject = require('./Subject');
const InAppNotificationObserver = require('./InAppNotificationObserver');
const StatusHistoryObserver = require('./StatusHistoryObserver');
const EmailNotificationObserver = require('./EmailNotificationObserver');

class ReportSubject extends Subject {
    constructor() {
        super();
    }

    static createDefault() {
        const subject = new ReportSubject();
        subject.attach(new InAppNotificationObserver());
        subject.attach(new StatusHistoryObserver());
        subject.attach(new EmailNotificationObserver());
        return subject;
    }

    async notifyReportCreated(report, changedBy = null) {
        return this.notify({
            event: 'REPORT_CREATED',
            report,
            changedBy: changedBy || report.reporter_id,
            newStatus: report.status || 'submitted'
        });
    }

    async notifyStatusChanged(report, oldStatus, newStatus, changedBy = null, notes = null) {
        return this.notify({
            event: 'STATUS_CHANGED',
            report,
            oldStatus,
            newStatus,
            changedBy,
            notes
        });
    }
}

module.exports = ReportSubject;
