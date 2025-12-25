var sq1 = U((W9Q) => {
    Object.defineProperty(W9Q, "__esModule", {
        value: !0
    });
    var f64 = mx(),
        h64 = Fj(),
        g64 = LE(),
        YdA = g64.getGlobalObject();

    function u64() {
        try {
            return new ErrorEvent(""), !0
        } catch (A) {
            return !1
        }
    }

    function m64() {
        try {
            return new DOMError(""), !0
        } catch (A) {
            return !1
        }
    }

    function d64() {
        try {
            return new DOMException(""), !0
        } catch (A) {
            return !1
        }
    }

    function rq1() {
        if (!("fetch" in YdA)) return !1;
        try {
            return new Request("http://www.example.com"), !0
        } catch (A) {
            return !1
        }
    }

    function oq1(A) {
        return A && /^function fetch\(\)\s+\{\s+\[native code\]\s+\}$/.test(A.toString())
    }

    function p64() {
        if (typeof EdgeRuntime === "string") return !0;
        if (!rq1()) return !1;
        if (oq1(YdA.fetch)) return !0;
        let A = !1,
            Q = YdA.document;
        if (Q && typeof Q.createElement === "function") try {
            let B = Q.createElement("iframe");
            if (B.hidden = !0, Q.head.appendChild(B), B.contentWindow && B.contentWindow.fetch) A = oq1(B.contentWindow.fetch);
            Q.head.removeChild(B)
        } catch (B) {
            f64.DEBUG_BUILD && h64.logger.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", B)
        }
        return A
    }

    function c64() {
        return "ReportingObserver" in YdA
    }

    function l64() {
        if (!rq1()) return !1;
        try {
            return new Request("_", {
                referrerPolicy: "origin"
            }), !0
        } catch (A) {
            return !1
        }
    }
    W9Q.isNativeFetch = oq1;
    W9Q.supportsDOMError = m64;
    W9Q.supportsDOMException = d64;
    W9Q.supportsErrorEvent = u64;
    W9Q.supportsFetch = rq1;
    W9Q.supportsNativeFetch = p64;
    W9Q.supportsReferrerPolicy = l64;
    W9Q.supportsReportingObserver = c64
});
