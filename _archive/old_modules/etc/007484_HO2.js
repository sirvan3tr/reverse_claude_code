var HO2 = U((KO2) => {
    Object.defineProperty(KO2, "__esModule", {
        value: !0
    });
    KO2.OTLPTraceExporter = void 0;
    var IO2 = DY1(),
        xT5 = ck(),
        yT5 = mk();
    class WO2 extends yT5.OTLPExporterBase {
        constructor(A = {}) {
            super((0, IO2.createOtlpGrpcExportDelegate)((0, IO2.convertLegacyOtlpGrpcOptions)(A, "TRACES"), xT5.ProtobufTraceSerializer, "TraceExportService", "/opentelemetry.proto.collector.trace.v1.TraceService/Export"))
        }
    }
    KO2.OTLPTraceExporter = WO2
});
