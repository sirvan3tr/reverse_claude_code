function dXQ(A, Q = {}) {
    let B = US4(A, {
        streamIsTTY: A && A.isTTY,
        ...Q
    });
    return $S4(B)
}
