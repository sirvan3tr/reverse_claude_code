var rZB = U((aZB) => {
    Object.defineProperty(aZB, "__esModule", {
        value: !0
    });
    aZB.ConsoleLogRecordExporter = void 0;
    var iZB = O3();
    class nZB {
        export (A, Q) {
            this._sendLogRecords(A, Q)
        }
        shutdown() {
            return Promise.resolve()
        }
        _exportInfo(A) {
            return {
                resource: {
                    attributes: A.resource.attributes
                },
                instrumentationScope: A.instrumentationScope,
                timestamp: (0, iZB.hrTimeToMicroseconds)(A.hrTime),
                traceId: A.spanContext?.traceId,
                spanId: A.spanContext?.spanId,
                traceFlags: A.spanContext?.traceFlags,
                severityText: A.severityText,
                severityNumber: A.severityNumber,
                body: A.body,
                attributes: A.attributes
            }
        }
        _sendLogRecords(A, Q) {
            for (let B of A) console.dir(this._exportInfo(B), {
                depth: 3
            });
            Q?.({
                code: iZB.ExportResultCode.SUCCESS
            })
        }
    }
    aZB.ConsoleLogRecordExporter = nZB
});
