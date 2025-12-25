function qd(A) {
    let Q = A.split(" ")[0] || "",
        {
            withDoubleQuotes: B,
            fullyUnquoted: G
        } = ku5(A, Q === "jq"),
        Z = {
            originalCommand: A,
            baseCommand: Q,
            unquotedContent: B,
            fullyUnquotedContent: bu5(G)
        },
        Y = [hu5, gu5, mu5, pu5, du5];
    for (let X of Y) {
        let I = X(Z);
        if (I.behavior === "allow") return {
            behavior: "passthrough",
            message: I.decisionReason?.type === "other" ? I.decisionReason.reason : "Command allowed"
        };
        if (I.behavior !== "passthrough") return I
    }
    let J = [cu5, su5, lu5, iu5, au5, ou5, ru5, nu5];
    for (let X of J) {
        let I = X(Z);
        if (I.behavior === "ask") return I
    }
    return {
        behavior: "passthrough",
        message: "Command passed all security checks"
    }
}
