async function h62(A, Q) {
    let B = jA(),
        G = f62(A, Q);
    if (!B.existsSync(G)) return null;
    try {
        let Z = B.readFileSync(G, {
            encoding: "utf-8"
        });
        return JSON.parse(Z)
    } catch (Z) {
        let Y = Z instanceof Error ? Z : Error(String(Z));
        return t(Y), k(`Failed to load MCPB cache metadata: ${Z}`, {
            level: "error"
        }), null
    }
}
