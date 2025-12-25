var CN2 = U((EN2) => {
    Object.defineProperty(EN2, "__esModule", {
        value: !0
    });
    EN2.OTLPLogExporter = void 0;
    var DN2 = DY1(),
        _j5 = ck(),
        jj5 = mk();
    class FN2 extends jj5.OTLPExporterBase {
        constructor(A = {}) {
            super((0, DN2.createOtlpGrpcExportDelegate)((0, DN2.convertLegacyOtlpGrpcOptions)(A, "LOGS"), _j5.ProtobufLogsSerializer, "LogsExportService", "/opentelemetry.proto.collector.logs.v1.LogsService/Export"))
        }
    }
    EN2.OTLPLogExporter = FN2
});
