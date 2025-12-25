var U4Q = U(($4Q) => {
    Object.defineProperty($4Q, "__esModule", {
        value: !0
    });
    var z4Q = qN1(),
        yO = ezA(),
        C4Q = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");

    function NN1(A) {
        if (!A) return;
        let Q = A.match(C4Q);
        if (!Q) return;
        let B;
        if (Q[3] === "1") B = !0;
        else if (Q[3] === "0") B = !1;
        return {
            traceId: Q[1],
            parentSampled: B,
            parentSpanId: Q[2]
        }
    }

    function y54(A, Q) {
        let B = NN1(A),
            G = z4Q.baggageHeaderToDynamicSamplingContext(Q),
            {
                traceId: Z,
                parentSpanId: Y,
                parentSampled: J
            } = B || {};
        if (!B) return {
            traceparentData: B,
            dynamicSamplingContext: void 0,
            propagationContext: {
                traceId: Z || yO.uuid4(),
                spanId: yO.uuid4().substring(16)
            }
        };
        else return {
            traceparentData: B,
            dynamicSamplingContext: G || {},
            propagationContext: {
                traceId: Z || yO.uuid4(),
                parentSpanId: Y || yO.uuid4().substring(16),
                spanId: yO.uuid4().substring(16),
                sampled: J,
                dsc: G || {}
            }
        }
    }

    function v54(A, Q) {
        let B = NN1(A),
            G = z4Q.baggageHeaderToDynamicSamplingContext(Q),
            {
                traceId: Z,
                parentSpanId: Y,
                parentSampled: J
            } = B || {};
        if (!B) return {
            traceId: Z || yO.uuid4(),
            spanId: yO.uuid4().substring(16)
        };
        else return {
            traceId: Z || yO.uuid4(),
            parentSpanId: Y || yO.uuid4().substring(16),
            spanId: yO.uuid4().substring(16),
            sampled: J,
            dsc: G || {}
        }
    }

    function k54(A = yO.uuid4(), Q = yO.uuid4().substring(16), B) {
        let G = "";
        if (B !== void 0) G = B ? "-1" : "-0";
        return `${A}-${Q}${G}`
    }
    $4Q.TRACEPARENT_REGEXP = C4Q;
    $4Q.extractTraceparentData = NN1;
    $4Q.generateSentryTraceHeader = k54;
    $4Q.propagationContextFromHeaders = v54;
    $4Q.tracingContextFromHeaders = y54
});
