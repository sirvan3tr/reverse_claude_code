var WYB = U((XYB) => {
    Object.defineProperty(XYB, "__esModule", {
        value: !0
    });
    XYB.BatchLogRecordProcessorBase = void 0;
    var ha8 = y9(),
        SM = O3();
    class JYB {
        _exporter;
        _maxExportBatchSize;
        _maxQueueSize;
        _scheduledDelayMillis;
        _exportTimeoutMillis;
        _isExporting = !1;
        _finishedLogRecords = [];
        _timer;
        _shutdownOnce;
        constructor(A, Q) {
            if (this._exporter = A, this._maxExportBatchSize = Q?.maxExportBatchSize ?? (0, SM.getNumberFromEnv)("OTEL_BLRP_MAX_EXPORT_BATCH_SIZE") ?? 512, this._maxQueueSize = Q?.maxQueueSize ?? (0, SM.getNumberFromEnv)("OTEL_BLRP_MAX_QUEUE_SIZE") ?? 2048, this._scheduledDelayMillis = Q?.scheduledDelayMillis ?? (0, SM.getNumberFromEnv)("OTEL_BLRP_SCHEDULE_DELAY") ?? 5000, this._exportTimeoutMillis = Q?.exportTimeoutMillis ?? (0, SM.getNumberFromEnv)("OTEL_BLRP_EXPORT_TIMEOUT") ?? 30000, this._shutdownOnce = new SM.BindOnceFuture(this._shutdown, this), this._maxExportBatchSize > this._maxQueueSize) ha8.diag.warn("BatchLogRecordProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize"), this._maxExportBatchSize = this._maxQueueSize
        }
        onEmit(A) {
            if (this._shutdownOnce.isCalled) return;
            this._addToBuffer(A)
        }
        forceFlush() {
            if (this._shutdownOnce.isCalled) return this._shutdownOnce.promise;
            return this._flushAll()
        }
        shutdown() {
            return this._shutdownOnce.call()
        }
        async _shutdown() {
            this.onShutdown(), await this._flushAll(), await this._exporter.shutdown()
        }
        _addToBuffer(A) {
            if (this._finishedLogRecords.length >= this._maxQueueSize) return;
            this._finishedLogRecords.push(A), this._maybeStartTimer()
        }
        _flushAll() {
            return new Promise((A, Q) => {
                let B = [],
                    G = Math.ceil(this._finishedLogRecords.length / this._maxExportBatchSize);
                for (let Z = 0; Z < G; Z++) B.push(this._flushOneBatch());
                Promise.all(B).then(() => {
                    A()
                }).catch(Q)
            })
        }
        _flushOneBatch() {
            if (this._clearTimer(), this._finishedLogRecords.length === 0) return Promise.resolve();
            return new Promise((A, Q) => {
                (0, SM.callWithTimeout)(this._export(this._finishedLogRecords.splice(0, this._maxExportBatchSize)), this._exportTimeoutMillis).then(() => A()).catch(Q)
            })
        }
        _maybeStartTimer() {
            if (this._isExporting) return;
            let A = () => {
                this._isExporting = !0, this._flushOneBatch().then(() => {
                    if (this._isExporting = !1, this._finishedLogRecords.length > 0) this._clearTimer(), this._maybeStartTimer()
                }).catch((Q) => {
                    this._isExporting = !1, (0, SM.globalErrorHandler)(Q)
                })
            };
            if (this._finishedLogRecords.length >= this._maxExportBatchSize) return A();
            if (this._timer !== void 0) return;
            if (this._timer = setTimeout(() => A(), this._scheduledDelayMillis), typeof this._timer !== "number") this._timer.unref()
        }
        _clearTimer() {
            if (this._timer !== void 0) clearTimeout(this._timer), this._timer = void 0
        }
        _export(A) {
            let Q = () => SM.internal._export(this._exporter, A).then((G) => {
                    if (G.code !== SM.ExportResultCode.SUCCESS)(0, SM.globalErrorHandler)(G.error ?? Error(`BatchLogRecordProcessor: log record export failed (status ${G})`))
                }).catch(SM.globalErrorHandler),
                B = A.map((G) => G.resource).filter((G) => G.asyncAttributesPending);
            if (B.length === 0) return Q();
            else return Promise.all(B.map((G) => G.waitForAsyncAttributes?.())).then(Q, SM.globalErrorHandler)
        }
    }
    XYB.BatchLogRecordProcessorBase = JYB
});
