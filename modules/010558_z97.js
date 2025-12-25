function z97(A, Q, B) {
    let G = jA(),
        Z = h0(),
        Y = Y89(vK(nQ()), D97, Z),
        J = Y89(Y, F97(B));
    if (!I89(Y)) return t(Error(`Failed to create directory for bash output: ${Y}`)), "";
    try {
        return G.writeFileSync(J, E97(B, A, Q), {
            encoding: "utf-8",
            flush: !0
        }), J
    } catch (X) {
        return t(X instanceof Error ? X : Error(String(X))), ""
    }
}

