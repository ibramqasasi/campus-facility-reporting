class PriorityStrategy {
    calculatePriority(reportData) {
        throw new Error("Method 'calculatePriority()' must be implemented.");
    }

    getEstimatedSla(reportData) {
        throw new Error("Method 'getEstimatedSla()' must be implemented.");
    }

    getStrategyName() {
        return this.constructor.name;
    }
}

module.exports = PriorityStrategy;
