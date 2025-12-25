function xX5(A) {
    if (GY2(A)) return !1;
    if (A.message?.includes('"type":"overloaded_error"')) return !0;
    if (VY2(A)) return !0;
    let Q = A.headers?.get("x-should-retry");
    if (Q === "true" && !zB()) return !0;
    if (Q === "false") return !1;
    if (A instanceof SC) return !0;
    if (!A.status) return !1;
    if (A.status === 408) return !0;
    if (A.status === 409) return !0;
    if (A.status === 429) return !zB();
    if (A.status === 401) return GsA(), !0;
    if (A.status && A.status >= 500) return !0;
    return !1
}

