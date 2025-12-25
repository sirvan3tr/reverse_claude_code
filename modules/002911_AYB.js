var AYB = U((tZB) => {
    Object.defineProperty(tZB, "__esModule", {
        value: !0
    });
    tZB.SimpleLogRecordProcessor = void 0;
    var nZA = O3();
    class sZB {
        _exporter;
        _shutdownOnce;
        _unresolvedExports;
        constructor(A) {
            this._exporter = A, this._shutdownOnce = new nZA.BindOnceFuture(this._shutdown, this), this._unresolvedExports = new Set
        }
        onEmit(A) {
            if (this._shutdownOnce.isCalled) return;
            let Q = () => nZA.internal._export(this._exporter, [A]).then((B) => {
                if (B.code !== nZA.ExportResultCode.SUCCESS)(0, nZA.globalErrorHandler)(B.error ?? Error(`SimpleLogRecordProcessor: log record export failed (status ${B})`))
            }).catch(nZA.globalErrorHandler);
            if (A.resource.asyncAttributesPending) {
                let B = A.resource.waitForAsyncAttributes?.().then(() => {
                    return this._unresolvedExports.delete(B), Q()
                }, nZA.globalErrorHandler);
                if (B != null) this._unresolvedExports.add(B)
            } else Q()
        }
        async forceFlush() {
            await Promise.all(Array.from(this._unresolvedExports))
        }
        shutdown() {
            return this._shutdownOnce.call()
        }
        _shutdown() {
            return this._exporter.shutdown()
        }
    }
    tZB.SimpleLogRecordProcessor = sZB
});
