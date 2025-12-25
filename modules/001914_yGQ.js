var yGQ = U((xGQ) => {
    Object.defineProperty(xGQ, "__esModule", {
        value: !0
    });
    var gq4 = sL1(),
        uq4 = CQ();

    function mq4() {
        let A = gq4.lazyLoadedNodePerformanceMonitoringIntegrations.map((Q) => {
            try {
                return Q()
            } catch (B) {
                return
            }
        }).filter((Q) => !!Q);
        if (A.length === 0) uq4.logger.warn("Performance monitoring integrations could not be automatically loaded.");
        return A.filter((Q) => !!Q.loadDependency())
    }
    xGQ.autoDiscoverNodePerformanceMonitoringIntegrations = mq4
});
