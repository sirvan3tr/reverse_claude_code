var WL2 = U((XL2) => {
    Object.defineProperty(XL2, "__esModule", {
        value: !0
    });
    XL2.BatchSpanProcessorBase = void 0;
    var dVA = y9(),
        Ad = O3();
    class JL2 {
        _exporter;
        _maxExportBatchSize;
        _maxQueueSize;
        _scheduledDelayMillis;
        _exportTimeoutMillis;
        _isExporting = !1;
        _finishedSpans = [];
        _timer;
        _shutdownOnce;
        _droppedSpansCount = 0;
        constructor(A, Q) {
            if (this._exporter = A, this._maxExportBatchSize = typeof Q?.maxExportBatchSize === "number" ? Q.maxExportBatchSize : (0, Ad.getNumberFromEnv)("OTEL_BSP_MAX_EXPORT_BATCH_SIZE") ?? 512, this._maxQueueSize = typeof Q?.maxQueueSize === "number" ? Q.maxQueueSize : (0, Ad.getNumberFromEnv)("OTEL_BSP_MAX_QUEUE_SIZE") ?? 2048, this._scheduledDelayMillis = typeof Q?.scheduledDelayMillis === "number" ? Q.scheduledDelayMillis : (0, Ad.getNumberFromEnv)("OTEL_BSP_SCHEDULE_DELAY") ?? 5000, this._exportTimeoutMillis = typeof Q?.exportTimeoutMillis === "number" ? Q.exportTimeoutMillis : (0, Ad.getNumberFromEnv)("OTEL_BSP_EXPORT_TIMEOUT") ?? 30000, this._shutdownOnce = new Ad.BindOnceFuture(this._shutdown, this), this._maxExportBatchSize > this._maxQueueSize) dVA.diag.warn("BatchSpanProcessor: maxExportBatchSize must be smaller or equal to maxQueueSize, setting maxExportBatchSize to match maxQueueSize"), this._maxExportBatchSize = this._maxQueueSize
        }
        forceFlush() {
            if (this._shutdownOnce.isCalled) return this._shutdownOnce.promise;
            return this._flushAll()
        }
        onStart(A, Q) {}
        onEnd(A) {
            if (this._shutdownOnce.isCalled) return;
            if ((A.spanContext().traceFlags & dVA.TraceFlags.SAMPLED) === 0) return;
            this._addToBuffer(A)
        }
        shutdown() {
            return this._shutdownOnce.call()
        }
        _shutdown() {
            return Promise.resolve().then(() => {
                return this.onShutdown()
            }).then(() => {
                return this._flushAll()
            }).then(() => {
                return this._exporter.shutdown()
            })
        }
        _addToBuffer(A) {
            if (this._finishedSpans.length >= this._maxQueueSize) {
                if (this._droppedSpansCount === 0) dVA.diag.debug("maxQueueSize reached, dropping spans");
                this._droppedSpansCount++;
                return
            }
            if (this._droppedSpansCount > 0) dVA.diag.warn(`Dropped ${this._droppedSpansCount} spans because maxQueueSize reached`), this._droppedSpansCount = 0;
            this._finishedSpans.push(A), this._maybeStartTimer()
        }
        _flushAll() {
            return new Promise((A, Q) => {
                let B = [],
                    G = Math.ceil(this._finishedSpans.length / this._maxExportBatchSize);
                for (let Z = 0, Y = G; Z < Y; Z++) B.push(this._flushOneBatch());
                Promise.all(B).then(() => {
                    A()
                }).catch(Q)
            })
        }
        _flushOneBatch() {
            if (this._clearTimer(), this._finishedSpans.length === 0) return Promise.resolve();
            return new Promise((A, Q) => {
                let B = setTimeout(() => {
                    Q(Error("Timeout"))
                }, this._exportTimeoutMillis);
                dVA.context.with((0, Ad.suppressTracing)(dVA.context.active()), () => {
                    let G;
                    if (this._finishedSpans.length <= this._maxExportBatchSize) G = this._finishedSpans, this._finishedSpans = [];
                    else G = this._finishedSpans.splice(0, this._maxExportBatchSize);
                    let Z = () => this._exporter.export(G, (J) => {
                            if (clearTimeout(B), J.code === Ad.ExportResultCode.SUCCESS) A();
                            else Q(J.error ?? Error("BatchSpanProcessor: span export failed"))
                        }),
                        Y = null;
                    for (let J = 0, X = G.length; J < X; J++) {
                        let I = G[J];
                        if (I.resource.asyncAttributesPending && I.resource.waitForAsyncAttributes) Y ??= [], Y.push(I.resource.waitForAsyncAttributes())
                    }
                    if (Y === null) Z();
                    else Promise.all(Y).then(Z, (J) => {
                        (0, Ad.globalErrorHandler)(J), Q(J)
                    })
                })
            })
        }
        _maybeStartTimer() {
            if (this._isExporting) return;
            let A = () => {
                this._isExporting = !0, this._flushOneBatch().finally(() => {
                    if (this._isExporting = !1, this._finishedSpans.length > 0) this._clearTimer(), this._maybeStartTimer()
                }).catch((Q) => {
                    this._isExporting = !1, (0, Ad.globalErrorHandler)(Q)
                })
            };
            if (this._finishedSpans.length >= this._maxExportBatchSize) return A();
            if (this._timer !== void 0) return;
            if (this._timer = setTimeout(() => A(), this._scheduledDelayMillis), typeof this._timer !== "number") this._timer.unref()
        }
        _clearTimer() {
            if (this._timer !== void 0) clearTimeout(this._timer), this._timer = void 0
        }
    }
    XL2.BatchSpanProcessorBase = JL2
});
