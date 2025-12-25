function O49(A, Q, B) {
    try {
        let G = jA(),
            Z = q4(A);
        if (!G.existsSync(Z)) return null;
        let J = G.readFileSync(Z, {
            encoding: "utf-8"
        }).split(`
`);
        if (Q < 0 || Q >= J.length) return null;
        let X = J[Q];
        if (!X || B < 0 || B >= X.length) return null;
        let I = /[\w$'!]+|[+\-*/%&|^~<>=]+/g,
            W;
        while ((W = I.exec(X)) !== null) {
            let K = W.index,
                V = K + W[0].length;
            if (B >= K && B < V) {
                let H = W[0];
                return H.length > 30 ? H.slice(0, 27) + "..." : H
            }
        }
        return null
    } catch (G) {
        if (G instanceof Error) k(`Symbol extraction failed for ${A}:${Q}:${B}: ${G.message}`, {
            level: "warn"
        });
        return null
    }
}
