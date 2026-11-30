const PriorityStrategy = require('./PriorityStrategy');

class StandardPriorityStrategy extends PriorityStrategy {
    calculatePriority(reportData = {}) {
        const severity = (reportData.severity || '').toLowerCase();
        if (severity === 'medium') {
            return 'medium';
        }
        if (severity === 'high') {
            return 'medium';
        }
        return 'low';
    }

    getEstimatedSla(reportData = {}) {
        const priority = this.calculatePriority(reportData);
        return {
            hours: priority === 'medium' ? 24 : 48,
            description: priority === 'medium'
                ? 'General facility standard maintenance within 24 hours'
                : 'General facility low priority maintenance within 48 hours'
        };
    }
}

module.exports = StandardPriorityStrategy;
