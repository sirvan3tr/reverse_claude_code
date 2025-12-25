async function XB1(A, Q) {
    try {
        return [await Q(A), void 0]
    } catch (B) {
        if (CMA(B) && B.response) return [B.response, B];
        else throw B
    }
}
