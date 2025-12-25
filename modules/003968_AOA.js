function AOA(A) {
    let Q = A.match(/^cell-(\d+)$/);
    if (Q && Q[1]) {
        let B = parseInt(Q[1], 10);
        return isNaN(B) ? void 0 : B
    }
    return
}
