function mD9(A) {
    try {
        let Q = new URL(A);
        return {
            sessionId: uD9(),
            ingressUrl: Q.href,
            isUrl: !0,
            jsonlFile: null,
            isJsonlFile: !1
        }
    } catch {
        if (J$(A)) return {
            sessionId: A,
            ingressUrl: null,
            isUrl: !1,
            jsonlFile: null,
            isJsonlFile: !1
        };
        if (A.endsWith(".jsonl")) return {
            sessionId: uD9(),
            ingressUrl: null,
            isUrl: !1,
            jsonlFile: A,
            isJsonlFile: !0
        }
    }
    return null
}
