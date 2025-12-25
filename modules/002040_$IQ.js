function $IQ() {
    let A = process.env.ANTHROPIC_BASE_URL;
    if (!A) return !0;
    try {
        let Q = new URL(A).host;
        return ["api.anthropic.com"].includes(Q)
    } catch {
        return !1
    }
}
