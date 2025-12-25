var nX2 = U((lX2) => {
    Object.defineProperty(lX2, "__esModule", {
        value: !0
    });
    lX2.ConsoleMetricExporter = void 0;
    var cX2 = O3(),
        VK5 = bJ0();
    class gJ0 {
        _shutdown = !1;
        _temporalitySelector;
        constructor(A) {
            this._temporalitySelector = A?.temporalitySelector ?? VK5.DEFAULT_AGGREGATION_TEMPORALITY_SELECTOR
        }
        export (A, Q) {
            if (this._shutdown) {
                setImmediate(Q, {
                    code: cX2.ExportResultCode.FAILED
                });
                return
            }
            return gJ0._sendMetrics(A, Q)
        }
        forceFlush() {
            return Promise.resolve()
        }
        selectAggregationTemporality(A) {
            return this._temporalitySelector(A)
        }
        shutdown() {
            return this._shutdown = !0, Promise.resolve()
        }
        static _sendMetrics(A, Q) {
            for (let B of A.scopeMetrics)
                for (let G of B.metrics) console.dir({
                    descriptor: G.descriptor,
                    dataPointType: G.dataPointType,
                    dataPoints: G.dataPoints
                }, {
                    depth: null
                });
            Q({
                code: cX2.ExportResultCode.SUCCESS
            })
        }
    }
    lX2.ConsoleMetricExporter = gJ0
});
