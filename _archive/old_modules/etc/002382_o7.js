var o7 = U((ne7, dbQ) => {
    class JI extends Error {
        constructor(A) {
            super(A);
            this.name = "UndiciError", this.code = "UND_ERR"
        }
    }
    class qbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "ConnectTimeoutError", this.message = A || "Connect Timeout Error", this.code = "UND_ERR_CONNECT_TIMEOUT"
        }
    }
    class NbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "HeadersTimeoutError", this.message = A || "Headers Timeout Error", this.code = "UND_ERR_HEADERS_TIMEOUT"
        }
    }
    class LbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "HeadersOverflowError", this.message = A || "Headers Overflow Error", this.code = "UND_ERR_HEADERS_OVERFLOW"
        }
    }
    class ObQ extends JI {
        constructor(A) {
            super(A);
            this.name = "BodyTimeoutError", this.message = A || "Body Timeout Error", this.code = "UND_ERR_BODY_TIMEOUT"
        }
    }
    class MbQ extends JI {
        constructor(A, Q, B, G) {
            super(A);
            this.name = "ResponseStatusCodeError", this.message = A || "Response Status Code Error", this.code = "UND_ERR_RESPONSE_STATUS_CODE", this.body = G, this.status = Q, this.statusCode = Q, this.headers = B
        }
    }
    class RbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "InvalidArgumentError", this.message = A || "Invalid Argument Error", this.code = "UND_ERR_INVALID_ARG"
        }
    }
    class _bQ extends JI {
        constructor(A) {
            super(A);
            this.name = "InvalidReturnValueError", this.message = A || "Invalid Return Value Error", this.code = "UND_ERR_INVALID_RETURN_VALUE"
        }
    }
    class lb1 extends JI {
        constructor(A) {
            super(A);
            this.name = "AbortError", this.message = A || "The operation was aborted"
        }
    }
    class jbQ extends lb1 {
        constructor(A) {
            super(A);
            this.name = "AbortError", this.message = A || "Request aborted", this.code = "UND_ERR_ABORTED"
        }
    }
    class TbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "InformationalError", this.message = A || "Request information", this.code = "UND_ERR_INFO"
        }
    }
    class PbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "RequestContentLengthMismatchError", this.message = A || "Request body length does not match content-length header", this.code = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH"
        }
    }
    class SbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "ResponseContentLengthMismatchError", this.message = A || "Response body length does not match content-length header", this.code = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH"
        }
    }
    class xbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "ClientDestroyedError", this.message = A || "The client is destroyed", this.code = "UND_ERR_DESTROYED"
        }
    }
    class ybQ extends JI {
        constructor(A) {
            super(A);
            this.name = "ClientClosedError", this.message = A || "The client is closed", this.code = "UND_ERR_CLOSED"
        }
    }
    class vbQ extends JI {
        constructor(A, Q) {
            super(A);
            this.name = "SocketError", this.message = A || "Socket error", this.code = "UND_ERR_SOCKET", this.socket = Q
        }
    }
    class kbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "NotSupportedError", this.message = A || "Not supported error", this.code = "UND_ERR_NOT_SUPPORTED"
        }
    }
    class bbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "MissingUpstreamError", this.message = A || "No upstream has been added to the BalancedPool", this.code = "UND_ERR_BPL_MISSING_UPSTREAM"
        }
    }
    class fbQ extends Error {
        constructor(A, Q, B) {
            super(A);
            this.name = "HTTPParserError", this.code = Q ? `HPE_${Q}` : void 0, this.data = B ? B.toString() : void 0
        }
    }
    class hbQ extends JI {
        constructor(A) {
            super(A);
            this.name = "ResponseExceededMaxSizeError", this.message = A || "Response content exceeded max size", this.code = "UND_ERR_RES_EXCEEDED_MAX_SIZE"
        }
    }
    class gbQ extends JI {
        constructor(A, Q, {
            headers: B,
            data: G
        }) {
            super(A);
            this.name = "RequestRetryError", this.message = A || "Request retry error", this.code = "UND_ERR_REQ_RETRY", this.statusCode = Q, this.data = G, this.headers = B
        }
    }
    class ubQ extends JI {
        constructor(A, Q, {
            headers: B,
            data: G
        }) {
            super(A);
            this.name = "ResponseError", this.message = A || "Response error", this.code = "UND_ERR_RESPONSE", this.statusCode = Q, this.data = G, this.headers = B
        }
    }
    class mbQ extends JI {
        constructor(A, Q, B) {
            super(Q, {
                cause: A,
                ...B ?? {}
            });
            this.name = "SecureProxyConnectionError", this.message = Q || "Secure Proxy Connection failed", this.code = "UND_ERR_PRX_TLS", this.cause = A
        }
    }
    dbQ.exports = {
        AbortError: lb1,
        HTTPParserError: fbQ,
        UndiciError: JI,
        HeadersTimeoutError: NbQ,
        HeadersOverflowError: LbQ,
        BodyTimeoutError: ObQ,
        RequestContentLengthMismatchError: PbQ,
        ConnectTimeoutError: qbQ,
        ResponseStatusCodeError: MbQ,
        InvalidArgumentError: RbQ,
        InvalidReturnValueError: _bQ,
        RequestAbortedError: jbQ,
        ClientDestroyedError: xbQ,
        ClientClosedError: ybQ,
        InformationalError: TbQ,
        SocketError: vbQ,
        NotSupportedError: kbQ,
        ResponseContentLengthMismatchError: SbQ,
        BalancedPoolMissingUpstreamError: bbQ,
        ResponseExceededMaxSizeError: hbQ,
        RequestRetryError: gbQ,
        ResponseError: ubQ,
        SecureProxyConnectionError: mbQ
    }
});
