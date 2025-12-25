var RG1 = U((QK2) => {
    Object.defineProperty(QK2, "__esModule", {
        value: !0
    });
    QK2.OTLPExporterError = void 0;
    class AK2 extends Error {
        code;
        name = "OTLPExporterError";
        data;
        constructor(A, Q, B) {
            super(A);
            this.data = B, this.code = Q
        }
    }
    QK2.OTLPExporterError = AK2
});
