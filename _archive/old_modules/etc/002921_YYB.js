var YYB = U((GYB) => {
    Object.defineProperty(GYB, "__esModule", {
        value: !0
    });
    GYB.InMemoryLogRecordExporter = void 0;
    var QYB = O3();
    class BYB {
        _finishedLogRecords = [];
        _stopped = !1;
        export (A, Q) {
            if (this._stopped) return Q({
                code: QYB.ExportResultCode.FAILED,
                error: Error("Exporter has been stopped")
            });
            this._finishedLogRecords.push(...A), Q({
                code: QYB.ExportResultCode.SUCCESS
            })
        }
        shutdown() {
            return this._stopped = !0, this.reset(), Promise.resolve()
        }
        getFinishedLogRecords() {
            return this._finishedLogRecords
        }
        reset() {
            this._finishedLogRecords = []
        }
    }
    GYB.InMemoryLogRecordExporter = BYB
});
