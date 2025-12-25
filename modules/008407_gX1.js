function gX1(A, Q, B, G) {
    if (/(?:>>?)\s*\S*[$%]/.test(A.command)) return {
        behavior: "ask",
        message: "Shell expansion syntax in paths requires manual approval",
        decisionReason: {
            type: "other",
            reason: "Shell expansion syntax in paths requires manual approval"
        }
    };
    if (/>>\s*>\s*\(|>\s*>\s*\(|<\s*\(/.test(A.command)) return {
        behavior: "ask",
        message: "Process substitution (>(...) or <(...)) can execute arbitrary commands and requires manual approval",
        decisionReason: {
            type: "other",
            reason: "Process substitution requires manual approval"
        }
    };
    let {
        redirections: Z
    } = FS(A.command), Y = fm5(Z, Q, B, G);
    if (Y.behavior !== "passthrough") return Y;
    let J = fV(A.command);
    for (let X of J) {
        let I = bm5(X, Q, B, G);
        if (I.behavior === "ask" || I.behavior === "deny") return I
    }
    return {
        behavior: "passthrough",
        message: "All path commands validated successfully"
    }
}
