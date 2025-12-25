function DQ2(A, Q) {
    let B = jA(),
        G = ua(A, ".claude-plugin", "plugin.json");
    if (!B.existsSync(G)) return "unknown";
    try {
        let Z = B.readFileSync(G, {
            encoding: "utf-8"
        });
        return JSON.parse(Z).version || "unknown"
    } catch {
        return k(`Could not read version from manifest for ${Q}`), "unknown"
    }
}
