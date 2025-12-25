var wE0 = (A) => {
        return A.match(/^(.+):\*$/)?.[1] ?? null
    },
    LE0 = (A, Q) => {
        let B = A.command.trim(),
            {
                matchingDenyRules: G,
                matchingAskRules: Z,
                matchingAllowRules: Y
            } = NE0(A, Q, "exact");
        if (G[0] !== void 0) return {
            behavior: "deny",
            message: `Permission to use ${M9.name} with command ${B} has been denied.`,
            decisionReason: {
                type: "rule",
                rule: G[0]
            }
        };
        if (Z[0] !== void 0) return {
            behavior: "ask",
            message: iK(M9.name),
            decisionReason: {
                type: "rule",
                rule: Z[0]
            }
        };
        if (Y[0] !== void 0) return {
            behavior: "allow",
            updatedInput: A,
            decisionReason: {
                type: "rule",
                rule: Y[0]
            }
        };
        let J = {
            type: "other",
            reason: "This command requires approval"
        };
        return {
            behavior: "passthrough",
            message: iK(M9.name, J),
            decisionReason: J,
            suggestions: UE0(B)
        }
    },
    fk2 = (A, Q, B) => {
        let G = A.command.trim(),
            Z = LE0(A, Q);
        if (Z.behavior === "deny" || Z.behavior === "ask") return Z;
        let {
            matchingDenyRules: Y,
            matchingAskRules: J,
            matchingAllowRules: X
        } = NE0(A, Q, "prefix");
        if (Y[0] !== void 0) return {
            behavior: "deny",
            message: `Permission to use ${M9.name} with command ${G} has been denied.`,
            decisionReason: {
                type: "rule",
                rule: Y[0]
            }
        };
        if (J[0] !== void 0) return {
            behavior: "ask",
            message: iK(M9.name),
            decisionReason: {
                type: "rule",
                rule: J[0]
            }
        };
        let I = gX1(A, t1(), Q, B);
        if (I.behavior !== "passthrough") return I;
        if (Z.behavior === "allow") return Z;
        if (X[0] !== void 0) return {
            behavior: "allow",
            updatedInput: A,
            decisionReason: {
                type: "rule",
                rule: X[0]
            }
        };
        let W = yk2(A, Q);
        if (W.behavior !== "passthrough") return W;
        let K = Tk2(A, Q);
        if (K.behavior !== "passthrough") return K;
        if (M9.isReadOnly(A)) return {
            behavior: "allow",
            updatedInput: A,
            decisionReason: {
                type: "other",
                reason: "Read-only command is allowed"
            }
        };
        let V = {
            type: "other",
            reason: "This command requires approval"
        };
        return {
            behavior: "passthrough",
            message: iK(M9.name, V),
            decisionReason: V,
            suggestions: UE0(G)
        }
    };
