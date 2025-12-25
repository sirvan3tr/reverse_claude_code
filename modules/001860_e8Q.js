var e8Q = U((t8Q) => {
    Object.defineProperty(t8Q, "__esModule", {
        value: !0
    });
    var EU = CQ(),
        o8Q = XK(),
        s8Q = 30;

    function lH4(A, Q, B = EU.makePromiseBuffer(A.bufferSize || s8Q)) {
        let G = {},
            Z = (J) => B.drain(J);

        function Y(J) {
            let X = [];
            if (EU.forEachEnvelopeItem(J, (V, H) => {
                    let D = EU.envelopeItemTypeToDataCategory(H);
                    if (EU.isRateLimited(G, D)) {
                        let F = r8Q(V, H);
                        A.recordDroppedEvent("ratelimit_backoff", D, F)
                    } else X.push(V)
                }), X.length === 0) return EU.resolvedSyncPromise();
            let I = EU.createEnvelope(J[0], X),
                W = (V) => {
                    EU.forEachEnvelopeItem(I, (H, D) => {
                        let F = r8Q(H, D);
                        A.recordDroppedEvent(V, EU.envelopeItemTypeToDataCategory(D), F)
                    })
                },
                K = () => Q({
                    body: EU.serializeEnvelope(I, A.textEncoder)
                }).then((V) => {
                    if (V.statusCode !== void 0 && (V.statusCode < 200 || V.statusCode >= 300)) o8Q.DEBUG_BUILD && EU.logger.warn(`Sentry responded with status code ${V.statusCode} to sent event.`);
                    return G = EU.updateRateLimits(G, V), V
                }, (V) => {
                    throw W("network_error"), V
                });
            return B.add(K).then((V) => V, (V) => {
                if (V instanceof EU.SentryError) return o8Q.DEBUG_BUILD && EU.logger.error("Skipped sending event because buffer is full."), W("queue_overflow"), EU.resolvedSyncPromise();
                else throw V
            })
        }
        return Y.__sentry__baseTransport__ = !0, {
            send: Y,
            flush: Z
        }
    }

    function r8Q(A, Q) {
        if (Q !== "event" && Q !== "transaction") return;
        return Array.isArray(A) ? A[1] : void 0
    }
    t8Q.DEFAULT_TRANSPORT_BUFFER_SIZE = s8Q;
    t8Q.createTransport = lH4
});
