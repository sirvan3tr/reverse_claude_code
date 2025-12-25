var GL1 = U((V8Q) => {
    Object.defineProperty(V8Q, "__esModule", {
        value: !0
    });
    var Pe = CQ(),
        _5A = XK(),
        ldA = UCA(),
        LK4 = vdA(),
        OK4 = DU();

    function MK4(A, Q, B) {
        if (!LK4.hasTracingEnabled(Q)) return A.sampled = !1, A;
        if (A.sampled !== void 0) return A.setAttribute(ldA.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(A.sampled)), A;
        let G;
        if (typeof Q.tracesSampler === "function") G = Q.tracesSampler(B), A.setAttribute(ldA.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(G));
        else if (B.parentSampled !== void 0) G = B.parentSampled;
        else if (typeof Q.tracesSampleRate < "u") G = Q.tracesSampleRate, A.setAttribute(ldA.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(G));
        else G = 1, A.setAttribute(ldA.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, G);
        if (!K8Q(G)) return _5A.DEBUG_BUILD && Pe.logger.warn("[Tracing] Discarding transaction because of invalid sample rate."), A.sampled = !1, A;
        if (!G) return _5A.DEBUG_BUILD && Pe.logger.log(`[Tracing] Discarding transaction because ${typeof Q.tracesSampler==="function"?"tracesSampler returned 0 or false":"a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), A.sampled = !1, A;
        if (A.sampled = Math.random() < G, !A.sampled) return _5A.DEBUG_BUILD && Pe.logger.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(G)})`), A;
        return _5A.DEBUG_BUILD && Pe.logger.log(`[Tracing] starting ${A.op} transaction - ${OK4.spanToJSON(A).description}`), A
    }

    function K8Q(A) {
        if (Pe.isNaN(A) || !(typeof A === "number" || typeof A === "boolean")) return _5A.DEBUG_BUILD && Pe.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(A)} of type ${JSON.stringify(typeof A)}.`), !1;
        if (A < 0 || A > 1) return _5A.DEBUG_BUILD && Pe.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${A}.`), !1;
        return !0
    }
    V8Q.isValidSampleRate = K8Q;
    V8Q.sampleTransaction = MK4
});
