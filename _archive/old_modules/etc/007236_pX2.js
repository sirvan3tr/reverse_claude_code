var pX2 = U((mX2) => {
    Object.defineProperty(mX2, "__esModule", {
        value: !0
    });
    mX2.InMemoryMetricExporter = void 0;
    var gX2 = O3();
    class uX2 {
        _shutdown = !1;
        _aggregationTemporality;
        _metrics = [];
        constructor(A) {
            this._aggregationTemporality = A
        }
        export (A, Q) {
            if (this._shutdown) {
                setTimeout(() => Q({
                    code: gX2.ExportResultCode.FAILED
                }), 0);
                return
            }
            this._metrics.push(A), setTimeout(() => Q({
                code: gX2.ExportResultCode.SUCCESS
            }), 0)
        }
        getMetrics() {
            return this._metrics
        }
        forceFlush() {
            return Promise.resolve()
        }
        reset() {
            this._metrics = []
        }
        selectAggregationTemporality(A) {
            return this._aggregationTemporality
        }
        shutdown() {
            return this._shutdown = !0, Promise.resolve()
        }
    }
    mX2.InMemoryMetricExporter = uX2
});
