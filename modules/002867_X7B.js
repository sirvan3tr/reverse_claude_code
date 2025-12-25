var X7B = U((Y7B) => {
    Object.defineProperty(Y7B, "__esModule", {
        value: !0
    });
    Y7B.W3CTraceContextPropagator = Y7B.parseTraceParent = Y7B.TRACE_STATE_HEADER = Y7B.TRACE_PARENT_HEADER = void 0;
    var SsA = y9(),
        pl8 = sqA(),
        cl8 = Vp1();
    Y7B.TRACE_PARENT_HEADER = "traceparent";
    Y7B.TRACE_STATE_HEADER = "tracestate";
    var ll8 = "00",
        il8 = "(?!ff)[\\da-f]{2}",
        nl8 = "(?![0]{32})[\\da-f]{32}",
        al8 = "(?![0]{16})[\\da-f]{16}",
        ol8 = "[\\da-f]{2}",
        rl8 = new RegExp(`^\\s?(${il8})-(${nl8})-(${al8})-(${ol8})(-.*)?\\s?$`);

    function G7B(A) {
        let Q = rl8.exec(A);
        if (!Q) return null;
        if (Q[1] === "00" && Q[5]) return null;
        return {
            traceId: Q[2],
            spanId: Q[3],
            traceFlags: parseInt(Q[4], 16)
        }
    }
    Y7B.parseTraceParent = G7B;
    class Z7B {
        inject(A, Q, B) {
            let G = SsA.trace.getSpanContext(A);
            if (!G || (0, pl8.isTracingSuppressed)(A) || !(0, SsA.isSpanContextValid)(G)) return;
            let Z = `${ll8}-${G.traceId}-${G.spanId}-0${Number(G.traceFlags||SsA.TraceFlags.NONE).toString(16)}`;
            if (B.set(Q, Y7B.TRACE_PARENT_HEADER, Z), G.traceState) B.set(Q, Y7B.TRACE_STATE_HEADER, G.traceState.serialize())
        }
        extract(A, Q, B) {
            let G = B.get(Q, Y7B.TRACE_PARENT_HEADER);
            if (!G) return A;
            let Z = Array.isArray(G) ? G[0] : G;
            if (typeof Z !== "string") return A;
            let Y = G7B(Z);
            if (!Y) return A;
            Y.isRemote = !0;
            let J = B.get(Q, Y7B.TRACE_STATE_HEADER);
            if (J) {
                let X = Array.isArray(J) ? J.join(",") : J;
                Y.traceState = new cl8.TraceState(typeof X === "string" ? X : void 0)
            }
            return SsA.trace.setSpanContext(A, Y)
        }
        fields() {
            return [Y7B.TRACE_PARENT_HEADER, Y7B.TRACE_STATE_HEADER]
        }
    }
    Y7B.W3CTraceContextPropagator = Z7B
});
