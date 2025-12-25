var pq2 = U((mq2) => {
    Object.defineProperty(mq2, "__esModule", {
        value: !0
    });
    mq2.createOtlpGrpcExportDelegate = void 0;
    var r_5 = mk(),
        s_5 = _xA();

    function t_5(A, Q, B, G) {
        return (0, r_5.createOtlpNetworkExportDelegate)(A, Q, (0, s_5.createOtlpGrpcExporterTransport)({
            address: A.url,
            compression: A.compression,
            credentials: A.credentials,
            metadata: A.metadata,
            userAgent: A.userAgent,
            grpcName: B,
            grpcPath: G
        }))
    }
    mq2.createOtlpGrpcExportDelegate = t_5
});
