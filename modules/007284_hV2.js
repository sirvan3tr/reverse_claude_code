var hV2 = U((bV2) => {
    Object.defineProperty(bV2, "__esModule", {
        value: !0
    });
    bV2.ProtobufLogsSerializer = void 0;
    var kV2 = vG1(),
        QD5 = OX0(),
        BD5 = kV2.opentelemetry.proto.collector.logs.v1.ExportLogsServiceResponse,
        GD5 = kV2.opentelemetry.proto.collector.logs.v1.ExportLogsServiceRequest;
    bV2.ProtobufLogsSerializer = {
        serializeRequest: (A) => {
            let Q = (0, QD5.createExportLogsServiceRequest)(A);
            return GD5.encode(Q).finish()
        },
        deserializeResponse: (A) => {
            return BD5.decode(A)
        }
    }
});
