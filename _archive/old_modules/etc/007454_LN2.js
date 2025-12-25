var LN2 = U((qN2) => {
    Object.defineProperty(qN2, "__esModule", {
        value: !0
    });
    qN2.OTLPLogExporter = void 0;
    var Sj5 = mk(),
        xj5 = ck(),
        UN2 = dm();
    class wN2 extends Sj5.OTLPExporterBase {
        constructor(A = {}) {
            super((0, UN2.createOtlpHttpExportDelegate)((0, UN2.convertLegacyHttpOptions)(A, "LOGS", "v1/logs", {
                "Content-Type": "application/json"
            }), xj5.JsonLogsSerializer))
        }
    }
    qN2.OTLPLogExporter = wN2
});
