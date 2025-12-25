var hZB = U((bZB) => {
    Object.defineProperty(bZB, "__esModule", {
        value: !0
    });
    bZB.LoggerProviderSharedState = void 0;
    var xa8 = PZB(),
        ya8 = vZB();
    class kZB {
        resource;
        forceFlushTimeoutMillis;
        logRecordLimits;
        processors;
        loggers = new Map;
        activeProcessor;
        registeredLogRecordProcessors = [];
        constructor(A, Q, B, G) {
            if (this.resource = A, this.forceFlushTimeoutMillis = Q, this.logRecordLimits = B, this.processors = G, G.length > 0) this.registeredLogRecordProcessors = G, this.activeProcessor = new ya8.MultiLogRecordProcessor(this.registeredLogRecordProcessors, this.forceFlushTimeoutMillis);
            else this.activeProcessor = new xa8.NoopLogRecordProcessor
        }
    }
    bZB.LoggerProviderSharedState = kZB
});
