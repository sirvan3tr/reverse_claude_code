var ZL1 = U((D8Q) => {
    Object.defineProperty(D8Q, "__esModule", {
        value: !0
    });
    var jK4 = CQ(),
        TK4 = XK(),
        PK4 = cx(),
        SK4 = DU(),
        xK4 = ydA(),
        yK4 = BL1(),
        H8Q = GL1(),
        vK4 = ddA();

    function kK4() {
        let Q = this.getScope().getSpan();
        return Q ? {
            "sentry-trace": SK4.spanToTraceHeader(Q)
        } : {}
    }

    function bK4(A, Q) {
        let B = this.getClient(),
            G = B && B.getOptions() || {},
            Z = G.instrumenter || "sentry",
            Y = A.instrumenter || "sentry";
        if (Z !== Y) TK4.DEBUG_BUILD && jK4.logger.error(`A transaction was started with instrumenter=\`${Y}\`, but the SDK is configured with the \`${Z}\` instrumenter.
The transaction will not be sampled. Please use the ${Z} instrumentation to start transactions.`), A.sampled = !1;
        let J = new vK4.Transaction(A, this);
        if (J = H8Q.sampleTransaction(J, G, {
                name: A.name,
                parentSampled: A.parentSampled,
                transactionContext: A,
                attributes: {
                    ...A.data,
                    ...A.attributes
                },
                ...Q
            }), J.isRecording()) J.initSpanRecorder(G._experiments && G._experiments.maxSpans);
        if (B && B.emit) B.emit("startTransaction", J);
        return J
    }

    function fK4(A, Q, B, G, Z, Y, J, X = !1) {
        let I = A.getClient(),
            W = I && I.getOptions() || {},
            K = new yK4.IdleTransaction(Q, A, B, G, J, Z, X);
        if (K = H8Q.sampleTransaction(K, W, {
                name: Q.name,
                parentSampled: Q.parentSampled,
                transactionContext: Q,
                attributes: {
                    ...Q.data,
                    ...Q.attributes
                },
                ...Y
            }), K.isRecording()) K.initSpanRecorder(W._experiments && W._experiments.maxSpans);
        if (I && I.emit) I.emit("startTransaction", K);
        return K
    }

    function hK4() {
        let A = PK4.getMainCarrier();
        if (!A.__SENTRY__) return;
        if (A.__SENTRY__.extensions = A.__SENTRY__.extensions || {}, !A.__SENTRY__.extensions.startTransaction) A.__SENTRY__.extensions.startTransaction = bK4;
        if (!A.__SENTRY__.extensions.traceHeaders) A.__SENTRY__.extensions.traceHeaders = kK4;
        xK4.registerErrorInstrumentation()
    }
    D8Q.addTracingExtensions = hK4;
    D8Q.startIdleTransaction = fK4
});
