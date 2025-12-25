function Z91(A) {
    let Q = {},
        B = process.env.CLAUDE_CODE_EXTRA_BODY,
        G = {};
    if (B) try {
        let Y = R5(B);
        if (Y && typeof Y === "object" && !Array.isArray(Y)) G = Y;
        else k(`CLAUDE_CODE_EXTRA_BODY env var must be a JSON object, but was given ${B}`, {
            level: "error"
        })
    } catch (Y) {
        k(`Error parsing CLAUDE_CODE_EXTRA_BODY: ${Y instanceof Error?Y.message:String(Y)}`, {
            level: "error"
        })
    }
    let Z = {
        ...Q,
        ...G
    };
    if (A && A.length > 0)
        if (Z.anthropic_beta && Array.isArray(Z.anthropic_beta)) {
            let Y = Z.anthropic_beta,
                J = A.filter((X) => !Y.includes(X));
            Z.anthropic_beta = [...Y, ...J]
        } else Z.anthropic_beta = A;
    return Z
}

