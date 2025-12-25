var ML1 = U((b3Q) => {
    Object.defineProperty(b3Q, "__esModule", {
        value: !0
    });
    var UH = CQ(),
        Se = XK(),
        y3Q = Xh(),
        bD4 = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/],
        fD4 = [/^.*\/healthcheck$/, /^.*\/healthy$/, /^.*\/live$/, /^.*\/ready$/, /^.*\/heartbeat$/, /^.*\/health$/, /^.*\/healthz$/],
        v3Q = "InboundFilters",
        hD4 = (A = {}) => {
            return {
                name: v3Q,
                setupOnce() {},
                processEvent(Q, B, G) {
                    let Z = G.getOptions(),
                        Y = uD4(A, Z);
                    return mD4(Q, Y) ? null : Q
                }
            }
        },
        k3Q = y3Q.defineIntegration(hD4),
        gD4 = y3Q.convertIntegrationFnToClass(v3Q, k3Q);

    function uD4(A = {}, Q = {}) {
        return {
            allowUrls: [...A.allowUrls || [], ...Q.allowUrls || []],
            denyUrls: [...A.denyUrls || [], ...Q.denyUrls || []],
            ignoreErrors: [...A.ignoreErrors || [], ...Q.ignoreErrors || [], ...A.disableErrorDefaults ? [] : bD4],
            ignoreTransactions: [...A.ignoreTransactions || [], ...Q.ignoreTransactions || [], ...A.disableTransactionDefaults ? [] : fD4],
            ignoreInternal: A.ignoreInternal !== void 0 ? A.ignoreInternal : !0
        }
    }

    function mD4(A, Q) {
        if (Q.ignoreInternal && nD4(A)) return Se.DEBUG_BUILD && UH.logger.warn(`Event dropped due to being internal Sentry Error.
Event: ${UH.getEventDescription(A)}`), !0;
        if (dD4(A, Q.ignoreErrors)) return Se.DEBUG_BUILD && UH.logger.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${UH.getEventDescription(A)}`), !0;
        if (pD4(A, Q.ignoreTransactions)) return Se.DEBUG_BUILD && UH.logger.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${UH.getEventDescription(A)}`), !0;
        if (cD4(A, Q.denyUrls)) return Se.DEBUG_BUILD && UH.logger.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${UH.getEventDescription(A)}.
Url: ${tdA(A)}`), !0;
        if (!lD4(A, Q.allowUrls)) return Se.DEBUG_BUILD && UH.logger.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${UH.getEventDescription(A)}.
Url: ${tdA(A)}`), !0;
        return !1
    }

    function dD4(A, Q) {
        if (A.type || !Q || !Q.length) return !1;
        return iD4(A).some((B) => UH.stringMatchesSomePattern(B, Q))
    }

    function pD4(A, Q) {
        if (A.type !== "transaction" || !Q || !Q.length) return !1;
        let B = A.transaction;
        return B ? UH.stringMatchesSomePattern(B, Q) : !1
    }

    function cD4(A, Q) {
        if (!Q || !Q.length) return !1;
        let B = tdA(A);
        return !B ? !1 : UH.stringMatchesSomePattern(B, Q)
    }

    function lD4(A, Q) {
        if (!Q || !Q.length) return !0;
        let B = tdA(A);
        return !B ? !0 : UH.stringMatchesSomePattern(B, Q)
    }

    function iD4(A) {
        let Q = [];
        if (A.message) Q.push(A.message);
        let B;
        try {
            B = A.exception.values[A.exception.values.length - 1]
        } catch (G) {}
        if (B) {
            if (B.value) {
                if (Q.push(B.value), B.type) Q.push(`${B.type}: ${B.value}`)
            }
        }
        if (Se.DEBUG_BUILD && Q.length === 0) UH.logger.error(`Could not extract message for event ${UH.getEventDescription(A)}`);
        return Q
    }

    function nD4(A) {
        try {
            return A.exception.values[0].type === "SentryError"
        } catch (Q) {}
        return !1
    }

    function aD4(A = []) {
        for (let Q = A.length - 1; Q >= 0; Q--) {
            let B = A[Q];
            if (B && B.filename !== "<anonymous>" && B.filename !== "[native code]") return B.filename || null
        }
        return null
    }

    function tdA(A) {
        try {
            let Q;
            try {
                Q = A.exception.values[0].stacktrace.frames
            } catch (B) {}
            return Q ? aD4(Q) : null
        } catch (Q) {
            return Se.DEBUG_BUILD && UH.logger.error(`Cannot extract url for event ${UH.getEventDescription(A)}`), null
        }
    }
    b3Q.InboundFilters = gD4;
    b3Q.inboundFiltersIntegration = k3Q
});
