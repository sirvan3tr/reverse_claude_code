var wK2 = U(($K2) => {
    Object.defineProperty($K2, "__esModule", {
        value: !0
    });
    $K2.createOtlpNetworkExportDelegate = void 0;
    var YH5 = sJ0(),
        JH5 = tJ0();

    function XH5(A, Q, B) {
        return (0, JH5.createOtlpExportDelegate)({
            transport: B,
            serializer: Q,
            promiseHandler: (0, YH5.createBoundedQueueExportPromiseHandler)(A)
        }, {
            timeout: A.timeoutMillis
        })
    }
    $K2.createOtlpNetworkExportDelegate = XH5
});
