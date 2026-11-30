const PriorityStrategy = require('./PriorityStrategy');

class AcademicImpactPriorityStrategy extends PriorityStrategy {
    calculatePriority(reportData = {}) {
        const severity = (reportData.severity || '').toLowerCase();
        if (severity === 'high' || severity === 'critical') {
            return 'high';
        }
        return 'medium';
    }

    getEstimatedSla(reportData = {}) {
        const priority = this.calculatePriority(reportData);
        return {
            hours: priority === 'high' ? 6 : 12,
            description: priority === 'high'
                ? 'Academic facility urgent fix within 6 hours'
                : 'Academic facility standard fix within 12 hours'
        };
    }
}

module.exports = AcademicImpactPriorityStrategy;
