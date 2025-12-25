var aq2 = U((iq2) => {
    Object.defineProperty(iq2, "__esModule", {
        value: !0
    });
    iq2.OTLPMetricExporter = void 0;
    var Bj5 = mG1(),
        cq2 = DY1(),
        Gj5 = ck();
    class lq2 extends Bj5.OTLPMetricExporterBase {
        constructor(A) {
            super((0, cq2.createOtlpGrpcExportDelegate)((0, cq2.convertLegacyOtlpGrpcOptions)(A ?? {}, "METRICS"), Gj5.ProtobufMetricsSerializer, "MetricsExportService", "/opentelemetry.proto.collector.metrics.v1.MetricsService/Export"), A)
        }
    }
    iq2.OTLPMetricExporter = lq2
});
