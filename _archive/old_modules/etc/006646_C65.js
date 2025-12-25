function C65(A, Q, B, G) {
    let Z = [],
        Y = (J) => {
            let X = oG0(J, Q);
            if (B) X = z65(X, B);
            let {
                expanded: I,
                missingVars: W
            } = zWA(X);
            return Z.push(...W), I
        };
    if (A.type === "stdio" || !A.type) {
        let J = {
            ...A
        };
        if (J.command) J.command = Y(J.command);
        if (J.args) J.args = J.args.map((I) => Y(I));
        let X = {
            CLAUDE_PLUGIN_ROOT: Q,
            ...J.env || {}
        };
        for (let [I, W] of Object.entries(X))
            if (I !== "CLAUDE_PLUGIN_ROOT") X[I] = Y(W);
        if (J.env = X, G && Z.length > 0) {
            let I = [...new Set(Z)];
            k(`Missing environment variables in plugin MCP config: ${I.join(", ")}`, {
                level: "warn"
            })
        }
        return J
    }
    if (G && Z.length > 0) {
        let J = [...new Set(Z)];
        k(`Missing environment variables in plugin MCP config: ${J.join(", ")}`, {
            level: "warn"
        })
    }
    return A
}
