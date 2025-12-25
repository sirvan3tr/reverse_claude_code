async function MA2(A) {
    if (v81(A)) {
        let Q = xA2(A);
        if (Q) try {
            if ((await g6(Q, ["--list-extensions"], {
                    env: A50()
                })).stdout?.includes(Xs3)) return !0
        } catch {}
    } else if (XP(A)) return n30(A);
    return !1
}
