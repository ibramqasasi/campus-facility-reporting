const EmergencyPriorityStrategy = require('./EmergencyPriorityStrategy');
const AcademicImpactPriorityStrategy = require('./AcademicImpactPriorityStrategy');
const StandardPriorityStrategy = require('./StandardPriorityStrategy');

class PriorityContext {
    constructor(strategy = null) {
        this.strategy = strategy || new StandardPriorityStrategy();
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    getStrategy() {
        return this.strategy;
    }

    evaluate(reportData = {}) {
        return {
            priority: this.strategy.calculatePriority(reportData),
            sla: this.strategy.getEstimatedSla(reportData),
            strategyUsed: this.strategy.getStrategyName()
        };
    }

    static resolveStrategy({ facilityName = '', description = '', isEmergency = false, severity = '' } = {}) {
        const text = `${facilityName} ${description} ${severity}`.toLowerCase();

        const emergencyKeywords = ['bocor', 'gas', 'kebakaran', 'korslet', 'listrik', 'meledak', 'lift macet', 'roboh', 'bahaya'];
        const isEmergencyDetected = isEmergency || emergencyKeywords.some(keyword => text.includes(keyword));

        if (isEmergencyDetected) {
            return new EmergencyPriorityStrategy();
        }

        const academicKeywords = ['kelas', 'lab', 'laboratorium', 'proyektor', 'ujian', 'dosen', 'server', 'ac ruang', 'komputer'];
        const isAcademicDetected = academicKeywords.some(keyword => text.includes(keyword));

        if (isAcademicDetected) {
            return new AcademicImpactPriorityStrategy();
        }

        return new StandardPriorityStrategy();
    }
}

module.exports = PriorityContext;
