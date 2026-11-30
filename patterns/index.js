const PriorityStrategy = require('./strategy/PriorityStrategy');
const EmergencyPriorityStrategy = require('./strategy/EmergencyPriorityStrategy');
const AcademicImpactPriorityStrategy = require('./strategy/AcademicImpactPriorityStrategy');
const StandardPriorityStrategy = require('./strategy/StandardPriorityStrategy');
const PriorityContext = require('./strategy/PriorityContext');

const Subject = require('./observer/Subject');
const Observer = require('./observer/Observer');
const ReportSubject = require('./observer/ReportSubject');
const InAppNotificationObserver = require('./observer/InAppNotificationObserver');
const StatusHistoryObserver = require('./observer/StatusHistoryObserver');
const EmailNotificationObserver = require('./observer/EmailNotificationObserver');

module.exports = {
    // Strategy Pattern
    PriorityStrategy,
    EmergencyPriorityStrategy,
    AcademicImpactPriorityStrategy,
    StandardPriorityStrategy,
    PriorityContext,

    // Observer Pattern
    Subject,
    Observer,
    ReportSubject,
    InAppNotificationObserver,
    StatusHistoryObserver,
    EmailNotificationObserver
};
