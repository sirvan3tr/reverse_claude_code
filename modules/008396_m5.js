function _m5(A, Q, B, G) {
    if (J5A(A)) {
        let I = fX1(A) ? A : hX1(Q, A),
            {
                resolvedPath: W
            } = eX(jA(), I),
            K = HE0(W, B, G);
        return {
            allowed: K.allowed,
            resolvedPath: W,
            decisionReason: K.decisionReason
        }
    }
    let Z = Rm5(A),
        Y = fX1(Z) ? Z : hX1(Q, Z),
        {
            resolvedPath: J
        } = eX(jA(), Y),
        X = HE0(J, B, G);
    return {
        allowed: X.allowed,
        resolvedPath: J,
        decisionReason: X.decisionReason
    }
}

