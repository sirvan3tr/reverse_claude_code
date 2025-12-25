function D$0(A, Q, B, G, Z, Y) {
    let J = typeof A === "string" ? A : A.metadata.userFacingName(),
        X = Zr5(J);
    if (G(X), Z(X.length), Q) {
        let I = typeof A === "string" ? wS(J, B) : A.metadata;
        if (I.type !== "prompt" || (I.argNames ?? []).length === 0) Y(X, !0)
    }
}
