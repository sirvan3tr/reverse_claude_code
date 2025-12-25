function NE0(A, Q, B) {
    let G = ES(Q, M9, "deny"),
        Z = $E0(A, G, B),
        Y = ES(Q, M9, "ask"),
        J = $E0(A, Y, B),
        X = ES(Q, M9, "allow"),
        I = $E0(A, X, B);
    return {
        matchingDenyRules: Z,
        matchingAskRules: J,
        matchingAllowRules: I
    }
}

