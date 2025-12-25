var MD2 = U((LD2) => {
    Object.defineProperty(LD2, "__esModule", {
        value: !0
    });
    LD2.OTLPMetricExporter = void 0;
    var WE5 = QX0(),
        KE5 = ck(),
        qD2 = dm();
    class ND2 extends WE5.OTLPMetricExporterBase {
        constructor(A) {
            super((0, qD2.createOtlpHttpExportDelegate)((0, qD2.convertLegacyHttpOptions)(A ?? {}, "METRICS", "v1/metrics", {
                "Content-Type": "application/json"
            }), KE5.JsonMetricsSerializer), A)
        }
    }
    LD2.OTLPMetricExporter = ND2
});
