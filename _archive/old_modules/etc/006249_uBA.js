async function uBA(A, Q) {
    let B = C12(A);
    return await OR().insertMessageChain(B, !1, void 0, void 0, Q), B[B.length - 1]?.uuid || null
}
