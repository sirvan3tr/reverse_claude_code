var TX0 = U((YH2) => {
    Object.defineProperty(YH2, "__esModule", {
        value: !0
    });
    YH2.createExportTraceServiceRequest = YH2.toOtlpSpanEvent = YH2.toOtlpLink = YH2.sdkSpanToOtlpSpan = void 0;
    var kSA = bG1(),
        qD5 = kG1(),
        ND5 = 256,
        LD5 = 512;

    function QH2(A, Q) {
        let B = A & 255 | ND5;
        if (Q) B |= LD5;
        return B
    }

    function BH2(A, Q) {
        let B = A.spanContext(),
            G = A.status,
            Z = A.parentSpanContext?.spanId ? Q.encodeSpanContext(A.parentSpanContext?.spanId) : void 0;
        return {
            traceId: Q.encodeSpanContext(B.traceId),
            spanId: Q.encodeSpanContext(B.spanId),
            parentSpanId: Z,
            traceState: B.traceState?.serialize(),
            name: A.name,
            kind: A.kind == null ? 0 : A.kind + 1,
            startTimeUnixNano: Q.encodeHrTime(A.startTime),
            endTimeUnixNano: Q.encodeHrTime(A.endTime),
            attributes: (0, kSA.toAttributes)(A.attributes),
            droppedAttributesCount: A.droppedAttributesCount,
            events: A.events.map((Y) => ZH2(Y, Q)),
            droppedEventsCount: A.droppedEventsCount,
            status: {
                code: G.code,
                message: G.message
            },
            links: A.links.map((Y) => GH2(Y, Q)),
            droppedLinksCount: A.droppedLinksCount,
            flags: QH2(B.traceFlags, A.parentSpanContext?.isRemote)
        }
    }
    YH2.sdkSpanToOtlpSpan = BH2;

    function GH2(A, Q) {
        return {
            attributes: A.attributes ? (0, kSA.toAttributes)(A.attributes) : [],
            spanId: Q.encodeSpanContext(A.context.spanId),
            traceId: Q.encodeSpanContext(A.context.traceId),
            traceState: A.context.traceState?.serialize(),
            droppedAttributesCount: A.droppedAttributesCount || 0,
            flags: QH2(A.context.traceFlags, A.context.isRemote)
        }
    }
    YH2.toOtlpLink = GH2;

    function ZH2(A, Q) {
        return {
            attributes: A.attributes ? (0, kSA.toAttributes)(A.attributes) : [],
            name: A.name,
            timeUnixNano: Q.encodeHrTime(A.time),
            droppedAttributesCount: A.droppedAttributesCount || 0
        }
    }
    YH2.toOtlpSpanEvent = ZH2;

    function OD5(A, Q) {
        let B = (0, qD5.getOtlpEncoder)(Q);
        return {
            resourceSpans: RD5(A, B)
        }
    }
    YH2.createExportTraceServiceRequest = OD5;

    function MD5(A) {
        let Q = new Map;
        for (let B of A) {
            let G = Q.get(B.resource);
            if (!G) G = new Map, Q.set(B.resource, G);
            let Z = `${B.instrumentationScope.name}@${B.instrumentationScope.version||""}:${B.instrumentationScope.schemaUrl||""}`,
                Y = G.get(Z);
            if (!Y) Y = [], G.set(Z, Y);
            Y.push(B)
        }
        return Q
    }

    function RD5(A, Q) {
        let B = MD5(A),
            G = [],
            Z = B.entries(),
            Y = Z.next();
        while (!Y.done) {
            let [J, X] = Y.value, I = [], W = X.values(), K = W.next();
            while (!K.done) {
                let D = K.value;
                if (D.length > 0) {
                    let F = D.map((E) => BH2(E, Q));
                    I.push({
                        scope: (0, kSA.createInstrumentationScope)(D[0].instrumentationScope),
                        spans: F,
                        schemaUrl: D[0].instrumentationScope.schemaUrl
                    })
                }
                K = W.next()
            }
            let V = (0, kSA.createResource)(J),
                H = {
                    resource: V,
                    scopeSpans: I,
                    schemaUrl: V.schemaUrl
                };
            G.push(H), Y = Z.next()
        }
        return G
    }
});
