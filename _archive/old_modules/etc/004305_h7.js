function h7(A, Q = ZR) {
    let B = tSB(A, void 0, Q);
    return Object.assign(Object.assign({}, B), {
        parent: Q,
        getToken: tSB("=> getToken()", B, Q)
    })
}
