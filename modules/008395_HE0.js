function HE0(A, Q, B) {
    let G = B === "read" ? "read" : "edit",
        Z = wF(A, Q, G, "deny");
    if (Z !== null) return {
        allowed: !1,
        decisionReason: {
            type: "rule",
            rule: Z
        }
    };
    if (B !== "read") {
        let J = EE0(A);
        if (!J.safe) return {
            allowed: !1,
            decisionReason: {
                type: "other",
                reason: J.message
            }
        }
    }
    if (AS(A, Q)) return {
        allowed: !0
    };
    let Y = wF(A, Q, G, "allow");
    if (Y !== null) return {
        allowed: !0,
        decisionReason: {
            type: "rule",
            rule: Y
        }
    };
    return {
        allowed: !1
    }
}

