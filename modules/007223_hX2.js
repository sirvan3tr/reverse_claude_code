var hX2 = U((bX2) => {
    Object.defineProperty(bX2, "__esModule", {
        value: !0
    });
    bX2.PeriodicExportingMetricReader = void 0;
    var hJ0 = y9(),
        wG1 = O3(),
        KK5 = fJ0(),
        vX2 = fP();
    class kX2 extends KK5.MetricReader {
        _interval;
        _exporter;
        _exportInterval;
        _exportTimeout;
        constructor(A) {
            super({
                aggregationSelector: A.exporter.selectAggregation?.bind(A.exporter),
                aggregationTemporalitySelector: A.exporter.selectAggregationTemporality?.bind(A.exporter),
                metricProducers: A.metricProducers
            });
            if (A.exportIntervalMillis !== void 0 && A.exportIntervalMillis <= 0) throw Error("exportIntervalMillis must be greater than 0");
            if (A.exportTimeoutMillis !== void 0 && A.exportTimeoutMillis <= 0) throw Error("exportTimeoutMillis must be greater than 0");
            if (A.exportTimeoutMillis !== void 0 && A.exportIntervalMillis !== void 0 && A.exportIntervalMillis < A.exportTimeoutMillis) throw Error("exportIntervalMillis must be greater than or equal to exportTimeoutMillis");
            this._exportInterval = A.exportIntervalMillis ?? 60000, this._exportTimeout = A.exportTimeoutMillis ?? 30000, this._exporter = A.exporter
        }
        async _runOnce() {
            try {
                await (0, vX2.callWithTimeout)(this._doRun(), this._exportTimeout)
            } catch (A) {
                if (A instanceof vX2.TimeoutError) {
                    hJ0.diag.error("Export took longer than %s milliseconds and timed out.", this._exportTimeout);
                    return
                }(0, wG1.globalErrorHandler)(A)
            }
        }
        async _doRun() {
            let {
                resourceMetrics: A,
                errors: Q
            } = await this.collect({
                timeoutMillis: this._exportTimeout
            });
            if (Q.length > 0) hJ0.diag.error("PeriodicExportingMetricReader: metrics collection errors", ...Q);
            if (A.resource.asyncAttributesPending) try {
                await A.resource.waitForAsyncAttributes?.()
            } catch (G) {
                hJ0.diag.debug("Error while resolving async portion of resource: ", G), (0, wG1.globalErrorHandler)(G)
            }
            if (A.scopeMetrics.length === 0) return;
            let B = await wG1.internal._export(this._exporter, A);
            if (B.code !== wG1.ExportResultCode.SUCCESS) throw Error(`PeriodicExportingMetricReader: metrics export failed (error ${B.error})`)
        }
        onInitialized() {
            if (this._interval = setInterval(() => {
                    this._runOnce()
                }, this._exportInterval), typeof this._interval !== "number") this._interval.unref()
        }
        async onForceFlush() {
            await this._runOnce(), await this._exporter.forceFlush()
        }
        async onShutdown() {
            if (this._interval) clearInterval(this._interval);
            await this.onForceFlush(), await this._exporter.shutdown()
        }
    }
    bX2.PeriodicExportingMetricReader = kX2
});
