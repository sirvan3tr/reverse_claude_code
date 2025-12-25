var ZD2 = U((BD2) => {
    Object.defineProperty(BD2, "__esModule", {
        value: !0
    });
    BD2.createOtlpHttpExportDelegate = void 0;
    var jF5 = tJ0(),
        TF5 = rH2(),
        PF5 = sJ0(),
        SF5 = QD2();

    function xF5(A, Q) {
        return (0, jF5.createOtlpExportDelegate)({
            transport: (0, SF5.createRetryingTransport)({
                transport: (0, TF5.createHttpExporterTransport)(A)
            }),
            serializer: Q,
            promiseHandler: (0, PF5.createBoundedQueueExportPromiseHandler)(A)
        }, {
            timeout: A.timeoutMillis
        })
    }
    BD2.createOtlpHttpExportDelegate = xF5
});
