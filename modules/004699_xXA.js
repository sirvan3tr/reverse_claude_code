class xXA {
    generateId() {
        return "callback-id"
    }
    startMeasurement(A, Q) {
        return {
            end: () => null,
            discard: () => {},
            add: () => {},
            increment: () => {},
            event: {
                eventId: this.generateId(),
                status: ivB.InProgress,
                authority: "",
                libraryName: "",
                libraryVersion: "",
                clientId: "",
                name: A,
                startTimeMs: Date.now(),
                correlationId: Q || ""
            },
            measurement: new le1
        }
    }
    startPerformanceMeasurement() {
        return new le1
    }
    calculateQueuedTime() {
        return 0
    }
    addQueueMeasurement() {
        return
    }
    setPreQueueTime() {
        return
    }
    endMeasurement() {
        return null
    }
    discardMeasurements() {
        return
    }
    removePerformanceCallback() {
        return !0
    }
    addPerformanceCallback() {
        return ""
    }
    emitEvents() {
        return
    }
    addFields() {
        return
    }
    incrementFields() {
        return
    }
    cacheEventByCorrelationId() {
        return
    }
}
