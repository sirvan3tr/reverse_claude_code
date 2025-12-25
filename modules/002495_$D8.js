async function $D8() {
    let A;
    try {
        A = await blQ()
    } catch (K) {
        return t(K), KrA("bedrock")
    }
    if (!A?.length) return KrA("bedrock");
    let Q = cy(A, "claude-3-5-haiku-20241022"),
        B = cy(A, "claude-haiku-4-5-20251001"),
        G = cy(A, "claude-3-5-sonnet-20241022"),
        Z = cy(A, "claude-3-7-sonnet-20250219"),
        Y = cy(A, "claude-sonnet-4-20250514"),
        J = cy(A, "claude-sonnet-4-5-20250929"),
        X = cy(A, "claude-opus-4-20250514"),
        I = cy(A, "claude-opus-4-1-20250805"),
        W = cy(A, "claude-opus-4-5-20251101");
    return {
        haiku35: Q || V$A.bedrock,
        haiku45: B || H$A.bedrock,
        sonnet35: G || K$A.bedrock,
        sonnet37: Z || W$A.bedrock,
        sonnet40: Y || BAA.bedrock,
        sonnet45: J || xM1.bedrock,
        opus40: X || D$A.bedrock,
        opus41: I || F$A.bedrock,
        opus45: W || E$A.bedrock
    }
}

