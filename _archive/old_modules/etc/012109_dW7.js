function dW7(A) {
    let Q = jA();
    try {
        let {
            buffer: B
        } = Q.readSync(A, {
            length: 512
        }), G = B.toString("utf8"), Z = G.indexOf(`
`);
        if (Z === -1) return JSON.parse(G.trim()).type === "summary";
        let Y = G.substring(0, Z);
        return JSON.parse(Y).type === "summary"
    } catch {
        return !1
    }
}
