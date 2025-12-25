var WN2 = U((XN2) => {
    Object.defineProperty(XN2, "__esModule", {
        value: !0
    });
    XN2.OTLPLogExporter = void 0;
    var Uj5 = mk(),
        wj5 = ck(),
        YN2 = dm();
    class JN2 extends Uj5.OTLPExporterBase {
        constructor(A = {}) {
            super((0, YN2.createOtlpHttpExportDelegate)((0, YN2.convertLegacyHttpOptions)(A, "LOGS", "v1/logs", {
                "Content-Type": "application/x-protobuf"
            }), wj5.ProtobufLogsSerializer))
        }
    }
    XN2.OTLPLogExporter = JN2
});
