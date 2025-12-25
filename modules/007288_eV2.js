var eV2 = U((sV2) => {
    Object.defineProperty(sV2, "__esModule", {
        value: !0
    });
    sV2.ProtobufMetricsSerializer = void 0;
    var rV2 = vG1(),
        zD5 = _X0(),
        CD5 = rV2.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceResponse,
        $D5 = rV2.opentelemetry.proto.collector.metrics.v1.ExportMetricsServiceRequest;
    sV2.ProtobufMetricsSerializer = {
        serializeRequest: (A) => {
            let Q = (0, zD5.createExportMetricsServiceRequest)([A]);
            return $D5.encode(Q).finish()
        },
        deserializeResponse: (A) => {
            return CD5.decode(A)
        }
    }
});
