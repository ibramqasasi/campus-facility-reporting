class Subject {
    constructor() {
        this.observers = [];
    }

    attach(observer) {
        if (!observer || typeof observer.update !== 'function') {
            throw new Error('Observer must have an update method.');
        }

        const isExist = this.observers.includes(observer);
        if (!isExist) {
            this.observers.push(observer);
        }
    }

    detach(observer) {
        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    async notify(eventData) {
        const results = [];
        for (const observer of this.observers) {
            try {
                const res = await observer.update(eventData);
                results.push({ observer: observer.getName(), success: true, result: res });
            } catch (error) {
                console.error(`[Observer Error] ${observer.getName()}:`, error.message);
                results.push({ observer: observer.getName(), success: false, error: error.message });
            }
        }
        return results;
    }
}

module.exports = Subject;
