var ZO2 = U((BO2) => {
    Object.defineProperty(BO2, "__esModule", {
        value: !0
    });
    BO2.OTLPTraceExporter = void 0;
    var OT5 = mk(),
        MT5 = ck(),
        AO2 = dm();
    class QO2 extends OT5.OTLPExporterBase {
        constructor(A = {}) {
            super((0, AO2.createOtlpHttpExportDelegate)((0, AO2.convertLegacyHttpOptions)(A, "TRACES", "v1/traces", {
                "Content-Type": "application/x-protobuf"
            }), MT5.ProtobufTraceSerializer))
        }
    }
    BO2.OTLPTraceExporter = QO2
});
