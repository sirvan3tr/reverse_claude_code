var nL2 = U((lL2) => {
    Object.defineProperty(lL2, "__esModule", {
        value: !0
    });
    lL2.SimpleSpanProcessor = void 0;
    var HT5 = y9(),
        _Y1 = O3();
    class cL2 {
        _exporter;
        _shutdownOnce;
        _pendingExports;
        constructor(A) {
            this._exporter = A, this._shutdownOnce = new _Y1.BindOnceFuture(this._shutdown, this), this._pendingExports = new Set
        }
        async forceFlush() {
            if (await Promise.all(Array.from(this._pendingExports)), this._exporter.forceFlush) await this._exporter.forceFlush()
        }
        onStart(A, Q) {}
        onEnd(A) {
            if (this._shutdownOnce.isCalled) return;
            if ((A.spanContext().traceFlags & HT5.TraceFlags.SAMPLED) === 0) return;
            let Q = this._doExport(A).catch((B) => (0, _Y1.globalErrorHandler)(B));
            this._pendingExports.add(Q), Q.finally(() => this._pendingExports.delete(Q))
        }
        async _doExport(A) {
            if (A.resource.asyncAttributesPending) await A.resource.waitForAsyncAttributes?.();
            let Q = await _Y1.internal._export(this._exporter, [A]);
            if (Q.code !== _Y1.ExportResultCode.SUCCESS) throw Q.error ?? Error(`SimpleSpanProcessor: span export failed (status ${Q})`)
        }
        shutdown() {
            return this._shutdownOnce.call()
        }
        _shutdown() {
            return this._exporter.shutdown()
        }
    }
    lL2.SimpleSpanProcessor = cL2
});
