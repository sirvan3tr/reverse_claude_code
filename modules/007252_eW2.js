var eW2 = U((sW2) => {
    Object.defineProperty(sW2, "__esModule", {
        value: !0
    });
    sW2.OTLPExporterBase = void 0;
    class rW2 {
        _delegate;
        constructor(A) {
            this._delegate = A
        }
        export (A, Q) {
            this._delegate.export(A, Q)
        }
        forceFlush() {
            return this._delegate.forceFlush()
        }
        shutdown() {
            return this._delegate.shutdown()
        }
    }
    sW2.OTLPExporterBase = rW2
});
