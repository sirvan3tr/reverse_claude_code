var xD2 = U((PD2) => {
    Object.defineProperty(PD2, "__esModule", {
        value: !0
    });
    PD2.OTLPMetricExporter = void 0;
    var $E5 = mG1(),
        UE5 = ck(),
        jD2 = dm();
    class TD2 extends $E5.OTLPMetricExporterBase {
        constructor(A) {
            super((0, jD2.createOtlpHttpExportDelegate)((0, jD2.convertLegacyHttpOptions)(A ?? {}, "METRICS", "v1/metrics", {
                "Content-Type": "application/x-protobuf"
            }), UE5.ProtobufMetricsSerializer), A)
        }
    }
    PD2.OTLPMetricExporter = TD2
});
