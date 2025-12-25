var iL1 = U((e7Q) => {
    Object.defineProperty(e7Q, "__esModule", {
        value: !0
    });
    var ox = G6(),
        be = CQ();

    function Iw4(A, Q, B, G, Z = "auto.http.browser") {
        if (!ox.hasTracingEnabled() || !A.fetchData) return;
        let Y = Q(A.fetchData.url);
        if (A.endTimestamp && Y) {
            let D = A.fetchData.__span;
            if (!D) return;
            let F = G[D];
            if (F) Kw4(F, A), delete G[D];
            return
        }
        let J = ox.getCurrentScope(),
            X = ox.getClient(),
            {
                method: I,
                url: W
            } = A.fetchData,
            K = Ww4(W),
            V = K ? be.parseUrl(K).host : void 0,
            H = Y ? ox.startInactiveSpan({
                name: `${I} ${W}`,
                onlyIfParent: !0,
                attributes: {
                    url: W,
                    type: "fetch",
                    "http.method": I,
                    "http.url": K,
                    "server.address": V,
                    [ox.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: Z
                },
                op: "http.client"
            }) : void 0;
        if (H) A.fetchData.__span = H.spanContext().spanId, G[H.spanContext().spanId] = H;
        if (B(A.fetchData.url) && X) {
            let D = A.args[0];
            A.args[1] = A.args[1] || {};
            let F = A.args[1];
            F.headers = t7Q(D, X, J, F, H)
        }
        return H
    }

    function t7Q(A, Q, B, G, Z) {
        let Y = Z || B.getSpan(),
            J = ox.getIsolationScope(),
            {
                traceId: X,
                spanId: I,
                sampled: W,
                dsc: K
            } = {
                ...J.getPropagationContext(),
                ...B.getPropagationContext()
            },
            V = Y ? ox.spanToTraceHeader(Y) : be.generateSentryTraceHeader(X, I, W),
            H = be.dynamicSamplingContextToSentryBaggageHeader(K || (Y ? ox.getDynamicSamplingContextFromSpan(Y) : ox.getDynamicSamplingContextFromClient(X, Q, B))),
            D = G.headers || (typeof Request < "u" && be.isInstanceOf(A, Request) ? A.headers : void 0);
        if (!D) return {
            "sentry-trace": V,
            baggage: H
        };
        else if (typeof Headers < "u" && be.isInstanceOf(D, Headers)) {
            let F = new Headers(D);
            if (F.append("sentry-trace", V), H) F.append(be.BAGGAGE_HEADER_NAME, H);
            return F
        } else if (Array.isArray(D)) {
            let F = [...D, ["sentry-trace", V]];
            if (H) F.push([be.BAGGAGE_HEADER_NAME, H]);
            return F
        } else {
            let F = "baggage" in D ? D.baggage : void 0,
                E = [];
            if (Array.isArray(F)) E.push(...F);
            else if (F) E.push(F);
            if (H) E.push(H);
            return {
                ...D,
                "sentry-trace": V,
                baggage: E.length > 0 ? E.join(",") : void 0
            }
        }
    }

    function Ww4(A) {
        try {
            return new URL(A).href
        } catch (Q) {
            return
        }
    }

    function Kw4(A, Q) {
        if (Q.response) {
            ox.setHttpStatus(A, Q.response.status);
            let B = Q.response && Q.response.headers && Q.response.headers.get("content-length");
            if (B) {
                let G = parseInt(B);
                if (G > 0) A.setAttribute("http.response_content_length", G)
            }
        } else if (Q.error) A.setStatus("internal_error");
        A.end()
    }
    e7Q.addTracingHeadersToFetchRequest = t7Q;
    e7Q.instrumentFetchRequest = Iw4
});
