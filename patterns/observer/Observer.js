class Observer {
    async update(eventData) {
        throw new Error("Method 'update(eventData)' must be implemented.");
    }

    getName() {
        return this.constructor.name;
    }
}

module.exports = Observer;
