var DU = U((F6Q) => {
    Object.defineProperty(F6Q, "__esModule", {
        value: !0
    });
    var hN1 = CQ(),
        iJ4 = 0,
        V6Q = 1;

    function nJ4(A) {
        let {
            spanId: Q,
            traceId: B
        } = A.spanContext(), {
            data: G,
            op: Z,
            parent_span_id: Y,
            status: J,
            tags: X,
            origin: I
        } = H6Q(A);
        return hN1.dropUndefinedKeys({
            data: G,
            op: Z,
            parent_span_id: Y,
            span_id: Q,
            status: J,
            tags: X,
            trace_id: B,
            origin: I
        })
    }

    function aJ4(A) {
        let {
            traceId: Q,
            spanId: B
        } = A.spanContext(), G = D6Q(A);
        return hN1.generateSentryTraceHeader(Q, B, G)
    }

    function oJ4(A) {
        if (typeof A === "number") return K6Q(A);
        if (Array.isArray(A)) return A[0] + A[1] / 1e9;
        if (A instanceof Date) return K6Q(A.getTime());
        return hN1.timestampInSeconds()
    }

    function K6Q(A) {
        return A > 9999999999 ? A / 1000 : A
    }

    function H6Q(A) {
        if (rJ4(A)) return A.getSpanJSON();
        if (typeof A.toJSON === "function") return A.toJSON();
        return {}
    }

    function rJ4(A) {
        return typeof A.getSpanJSON === "function"
    }

    function D6Q(A) {
        let {
            traceFlags: Q
        } = A.spanContext();
        return Boolean(Q & V6Q)
    }
    F6Q.TRACE_FLAG_NONE = iJ4;
    F6Q.TRACE_FLAG_SAMPLED = V6Q;
    F6Q.spanIsSampled = D6Q;
    F6Q.spanTimeInputToSeconds = oJ4;
    F6Q.spanToJSON = H6Q;
    F6Q.spanToTraceContext = nJ4;
    F6Q.spanToTraceHeader = aJ4
});
