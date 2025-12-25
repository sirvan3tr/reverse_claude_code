function WD1(A) {
    if (F0(process.env.DISABLE_PROMPT_CACHING)) return !1;
    if (F0(process.env.DISABLE_PROMPT_CACHING_HAIKU)) {
        let Q = UK();
        if (A === Q) return !1
    }
    if (F0(process.env.DISABLE_PROMPT_CACHING_SONNET)) {
        let Q = CM();
        if (A === Q) return !1
    }
    if (F0(process.env.DISABLE_PROMPT_CACHING_OPUS)) {
        let Q = H1A();
        if (A === Q) return !1
    }
    return !0
}

