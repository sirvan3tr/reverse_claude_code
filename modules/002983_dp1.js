function dp1(A, Q = 0, B = {}) {
    if (typeof B !== "object") B = {};
    let {
        leading: G = !0,
        trailing: Z = !0,
        signal: Y
    } = B;
    return nYB(A, Q, {
        leading: G,
        trailing: Z,
        signal: Y,
        maxWait: Q
    })
}
