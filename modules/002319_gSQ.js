var gSQ = U((_i6) => {
    var vSQ = ySQ();

    function Mi6(A) {
        let {
            signer: Q,
            signer: B
        } = A, G = Object.assign(A, {
            eventSigner: Q,
            messageSigner: B
        }), Z = G.eventStreamPayloadHandlerProvider(G);
        return Object.assign(G, {
            eventStreamPayloadHandler: Z
        })
    }
    var kSQ = (A) => (Q, B) => async (G) => {
        let {
            request: Z
        } = G;
        if (!vSQ.HttpRequest.isInstance(Z)) return Q(G);
        return A.eventStreamPayloadHandler.handle(Q, G, B)
    }, bSQ = {
        tags: ["EVENT_STREAM", "SIGNATURE", "HANDLE"],
        name: "eventStreamHandlingMiddleware",
        relation: "after",
        toMiddleware: "awsAuthMiddleware",
        override: !0
    }, fSQ = (A) => async (Q) => {
        let {
            request: B
        } = Q;
        if (!vSQ.HttpRequest.isInstance(B)) return A(Q);
        return B.headers = {
            ...B.headers,
            "content-type": "application/vnd.amazon.eventstream",
            "x-amz-content-sha256": "STREAMING-AWS4-HMAC-SHA256-EVENTS"
        }, A({
            ...Q,
            request: B
        })
    }, hSQ = {
        step: "build",
        tags: ["EVENT_STREAM", "HEADER", "CONTENT_TYPE", "CONTENT_SHA256"],
        name: "eventStreamHeaderMiddleware",
        override: !0
    }, Ri6 = (A) => ({
        applyToStack: (Q) => {
            Q.addRelativeTo(kSQ(A), bSQ), Q.add(fSQ, hSQ)
        }
    });
    _i6.eventStreamHandlingMiddleware = kSQ;
    _i6.eventStreamHandlingMiddlewareOptions = bSQ;
    _i6.eventStreamHeaderMiddleware = fSQ;
    _i6.eventStreamHeaderMiddlewareOptions = hSQ;
    _i6.getEventStreamPlugin = Ri6;
    _i6.resolveEventStreamConfig = Mi6
});
