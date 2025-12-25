function Mk2(A, Q, B, G) {
    let Z = Ok2(A.replace(/^['"]|['"]$/g, ""));
    if (Z.includes("$") || Z.includes("%")) return {
        allowed: !1,
        resolvedPath: Z,
        decisionReason: {
            type: "other",
            reason: "Shell expansion syntax in paths requires manual approval"
        }
    };
    if (Nk2.test(Z)) {
        if (G === "write" || G === "create") return {
            allowed: !1,
            resolvedPath: Z,
            decisionReason: {
                type: "other",
                reason: "Glob patterns are not allowed in write operations. Please specify an exact file path."
            }
        };
        return _m5(Z, Q, B, G)
    }
    let Y = fX1(Z) ? Z : hX1(Q, Z),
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

