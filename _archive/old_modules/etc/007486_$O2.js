var $O2 = U((zO2) => {
    Object.defineProperty(zO2, "__esModule", {
        value: !0
    });
    zO2.OTLPTraceExporter = void 0;
    var bT5 = mk(),
        fT5 = ck(),
        FO2 = dm();
    class EO2 extends bT5.OTLPExporterBase {
        constructor(A = {}) {
            super((0, FO2.createOtlpHttpExportDelegate)((0, FO2.convertLegacyHttpOptions)(A, "TRACES", "v1/traces", {
                "Content-Type": "application/json"
            }), fT5.JsonTraceSerializer))
        }
    }
    zO2.OTLPTraceExporter = EO2
});
