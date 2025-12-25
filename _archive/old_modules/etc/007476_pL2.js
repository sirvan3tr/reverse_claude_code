var pL2 = U((mL2) => {
    Object.defineProperty(mL2, "__esModule", {
        value: !0
    });
    mL2.InMemorySpanExporter = void 0;
    var gL2 = O3();
    class uL2 {
        _finishedSpans = [];
        _stopped = !1;
        export (A, Q) {
            if (this._stopped) return Q({
                code: gL2.ExportResultCode.FAILED,
                error: Error("Exporter has been stopped")
            });
            this._finishedSpans.push(...A), setTimeout(() => Q({
                code: gL2.ExportResultCode.SUCCESS
            }), 0)
        }
        shutdown() {
            return this._stopped = !0, this._finishedSpans = [], this.forceFlush()
        }
        forceFlush() {
            return Promise.resolve()
        }
        reset() {
            this._finishedSpans = []
        }
        getFinishedSpans() {
            return this._finishedSpans
        }
    }
    mL2.InMemorySpanExporter = uL2
});
