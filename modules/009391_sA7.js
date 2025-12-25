function sA7(A, Q, B) {
    let G = Q.find((Z) => Z.name === A.toolName);
    if (!G) return A.toolName;
    try {
        let Z = G.inputSchema.safeParse(A.input),
            Y = Z.success ? Z.data : {},
            J = G.userFacingName(Y);
        if (!J) return A.toolName;
        let X = G.renderToolUseMessage(Y, {
            theme: B,
            verbose: !1
        });
        if (X) return $5.default.createElement(C, null, J, "(", X, ")");
        return J
    } catch {
        return A.toolName
    }
}

