var ML2 = U((LL2) => {
    Object.defineProperty(LL2, "__esModule", {
        value: !0
    });
    LL2.Tracer = void 0;
    var uF = y9(),
        RY1 = O3(),
        BT5 = yN2(),
        GT5 = uK0(),
        ZT5 = mK0();
    class NL2 {
        _sampler;
        _generalLimits;
        _spanLimits;
        _idGenerator;
        instrumentationScope;
        _resource;
        _spanProcessor;
        constructor(A, Q, B, G) {
            let Z = (0, GT5.mergeConfig)(Q);
            this._sampler = Z.sampler, this._generalLimits = Z.generalLimits, this._spanLimits = Z.spanLimits, this._idGenerator = Q.idGenerator || new ZT5.RandomIdGenerator, this._resource = B, this._spanProcessor = G, this.instrumentationScope = A
        }
        startSpan(A, Q = {}, B = uF.context.active()) {
            if (Q.root) B = uF.trace.deleteSpan(B);
            let G = uF.trace.getSpan(B);
            if ((0, RY1.isTracingSuppressed)(B)) return uF.diag.debug("Instrumentation suppressed, returning Noop Span"), uF.trace.wrapSpanContext(uF.INVALID_SPAN_CONTEXT);
            let Z = G?.spanContext(),
                Y = this._idGenerator.generateSpanId(),
                J, X, I;
            if (!Z || !uF.trace.isSpanContextValid(Z)) X = this._idGenerator.generateTraceId();
            else X = Z.traceId, I = Z.traceState, J = Z;
            let W = Q.kind ?? uF.SpanKind.INTERNAL,
                K = (Q.links ?? []).map(($) => {
                    return {
                        context: $.context,
                        attributes: (0, RY1.sanitizeAttributes)($.attributes)
                    }
                }),
                V = (0, RY1.sanitizeAttributes)(Q.attributes),
                H = this._sampler.shouldSample(B, X, A, W, V, K);
            I = H.traceState ?? I;
            let D = H.decision === uF.SamplingDecision.RECORD_AND_SAMPLED ? uF.TraceFlags.SAMPLED : uF.TraceFlags.NONE,
                F = {
                    traceId: X,
                    spanId: Y,
                    traceFlags: D,
                    traceState: I
                };
            if (H.decision === uF.SamplingDecision.NOT_RECORD) return uF.diag.debug("Recording is off, propagating context in a non-recording span"), uF.trace.wrapSpanContext(F);
            let E = (0, RY1.sanitizeAttributes)(Object.assign(V, H.attributes));
            return new BT5.SpanImpl({
                resource: this._resource,
                scope: this.instrumentationScope,
                context: B,
                spanContext: F,
                name: A,
                kind: W,
                links: K,
                parentSpanContext: J,
                attributes: E,
                startTime: Q.startTime,
                spanProcessor: this._spanProcessor,
                spanLimits: this._spanLimits
            })
        }
        startActiveSpan(A, Q, B, G) {
            let Z, Y, J;
            if (arguments.length < 2) return;
            else if (arguments.length === 2) J = Q;
            else if (arguments.length === 3) Z = Q, J = B;
            else Z = Q, Y = B, J = G;
            let X = Y ?? uF.context.active(),
                I = this.startSpan(A, Z, X),
                W = uF.trace.setSpan(X, I);
            return uF.context.with(W, J, void 0, I)
        }
        getGeneralLimits() {
            return this._generalLimits
        }
        getSpanLimits() {
            return this._spanLimits
        }
    }
    LL2.Tracer = NL2
});
