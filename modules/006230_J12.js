function J12(A) {
    let Q = vK(xa),
        B = LR(Q, `${A}.jsonl`),
        G = jA();
    try {
        return G.statSync(B), !0
    } catch {
        return !1
    }
}

