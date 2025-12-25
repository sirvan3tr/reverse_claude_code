function b97(A) {
    let Q;
    try {
        Q = fV(A)
    } catch {
        return {
            isSearch: !1,
            isRead: !1
        }
    }
    if (Q.length === 0) return {
        isSearch: !1,
        isRead: !1
    };
    let B = !1,
        G = !1;
    for (let Z of Q) {
        let Y = Z.trim().split(/\s+/)[0];
        if (!Y) continue;
        let J = v97.has(Y),
            X = k97.has(Y);
        if (!J && !X) return {
            isSearch: !1,
            isRead: !1
        };
        if (J) B = !0;
        if (X) G = !0
    }
    return {
        isSearch: B,
        isRead: G
    }
}

