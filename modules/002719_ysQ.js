function ysQ() {
    let A = xsQ();
    if (!A) return {};
    let Q = parseInt(process.env.CLAUDE_CODE_OTEL_HEADERS_HELPER_DEBOUNCE_MS || l_8.toString());
    if (BsA && Date.now() - wsQ < Q) return BsA;
    if (c_8()) {
        if (!uZ(!0)) return {}
    }
    try {
        let B = xZ(A, {
            timeout: 30000
        })?.toString().trim();
        if (!B) throw Error("otelHeadersHelper did not return a valid value");
        let G = JSON.parse(B);
        if (typeof G !== "object" || G === null || Array.isArray(G)) throw Error("otelHeadersHelper must return a JSON object with string key-value pairs");
        for (let [Z, Y] of Object.entries(G))
            if (typeof Y !== "string") throw Error(`otelHeadersHelper returned non-string value for key "${Z}": ${typeof Y}`);
        return BsA = G, wsQ = Date.now(), BsA
    } catch (B) {
        throw t(Error(`Error getting OpenTelemetry headers from otelHeadersHelper (in settings): ${B instanceof Error?B.message:String(B)}`)), B
    }
}

