const PriorityStrategy = require('./PriorityStrategy');

class EmergencyPriorityStrategy extends PriorityStrategy {
    calculatePriority(reportData) {
        return 'high';
    }

    getEstimatedSla(reportData) {
        return {
            hours: 2,
            description: 'Emergency response SLA within 2 hours'
        };
    }
}

module.exports = EmergencyPriorityStrategy;
