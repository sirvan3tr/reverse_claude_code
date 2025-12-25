function H50(A, Q) {
    let B = jA(),
        G = LR(A, w12),
        Z = `${G}.tmp`;
    try {
        if (!B.existsSync(A)) B.mkdirSync(A);
        return B.writeFileSync(Z, JSON.stringify(Q, null, 2), {
            encoding: "utf-8",
            flush: !0,
            mode: 384
        }), B.renameSync(Z, G), !0
    } catch (Y) {
        t(Y);
        try {
            if (B.existsSync(Z)) B.unlinkSync(Z)
        } catch {}
        return !1
    }
}

