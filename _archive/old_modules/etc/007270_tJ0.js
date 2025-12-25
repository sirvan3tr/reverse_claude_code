var tJ0 = U((zK2) => {
    Object.defineProperty(zK2, "__esModule", {
        value: !0
    });
    zK2.createOtlpExportDelegate = void 0;
    var e2A = O3(),
        FK2 = RG1(),
        BH5 = DK2(),
        GH5 = y9();
    class EK2 {
        _transport;
        _serializer;
        _responseHandler;
        _promiseQueue;
        _timeout;
        _diagLogger;
        constructor(A, Q, B, G, Z) {
            this._transport = A, this._serializer = Q, this._responseHandler = B, this._promiseQueue = G, this._timeout = Z, this._diagLogger = GH5.diag.createComponentLogger({
                namespace: "OTLPExportDelegate"
            })
        }
        export (A, Q) {
            if (this._diagLogger.debug("items to be sent", A), this._promiseQueue.hasReachedLimit()) {
                Q({
                    code: e2A.ExportResultCode.FAILED,
                    error: Error("Concurrent export limit reached")
                });
                return
            }
            let B = this._serializer.serializeRequest(A);
            if (B == null) {
                Q({
                    code: e2A.ExportResultCode.FAILED,
                    error: Error("Nothing to send")
                });
                return
            }
            this._promiseQueue.pushPromise(this._transport.send(B, this._timeout).then((G) => {
                if (G.status === "success") {
                    if (G.data != null) try {
                        this._responseHandler.handleResponse(this._serializer.deserializeResponse(G.data))
                    } catch (Z) {
                        this._diagLogger.warn("Export succeeded but could not deserialize response - is the response specification compliant?", Z, G.data)
                    }
                    Q({
                        code: e2A.ExportResultCode.SUCCESS
                    });
                    return
                } else if (G.status === "failure" && G.error) {
                    Q({
                        code: e2A.ExportResultCode.FAILED,
                        error: G.error
                    });
                    return
                } else if (G.status === "retryable") Q({
                    code: e2A.ExportResultCode.FAILED,
                    error: new FK2.OTLPExporterError("Export failed with retryable status")
                });
                else Q({
                    code: e2A.ExportResultCode.FAILED,
                    error: new FK2.OTLPExporterError("Export failed with unknown error")
                })
            }, (G) => Q({
                code: e2A.ExportResultCode.FAILED,
                error: G
            })))
        }
        forceFlush() {
            return this._promiseQueue.awaitAll()
        }
        async shutdown() {
            this._diagLogger.debug("shutdown started"), await this.forceFlush(), this._transport.shutdown()
        }
    }

    function ZH5(A, Q) {
        return new EK2(A.transport, A.serializer, (0, BH5.createLoggingPartialSuccessResponseHandler)(), A.promiseHandler, Q.timeout)
    }
    zK2.createOtlpExportDelegate = ZH5
});
