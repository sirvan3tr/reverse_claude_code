function dY0(A) {
    if (!bKA(zB()) || A.status !== 429) return;
    try {
        let Q = {
            ...iR
        };
        if (A.headers) {
            let B = kY0(A.headers);
            Q = XY2(B)
        }
        if (Q.status = "rejected", !Ze(iR, Q)) y71(Q)
    } catch (Q) {
        t(Q)
    }
}
