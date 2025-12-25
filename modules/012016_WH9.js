function WH9() {
    if (!d$1.includes(kQ())) throw Error("Unsupported platform - Claude Desktop integration only works on macOS and WSL.");
    try {
        let A = UW7();
        if (!jA().existsSync(A)) return {};
        let Q = jA().readFileSync(A, {
                encoding: "utf8"
            }),
            B = R5(Q);
        if (!B || typeof B !== "object") return {};
        let G = B.mcpServers;
        if (!G || typeof G !== "object") return {};
        let Z = {};
        for (let [Y, J] of Object.entries(G)) {
            if (!J || typeof J !== "object") continue;
            let X = m50.safeParse(J);
            if (X.success) Z[Y] = X.data
        }
        return Z
    } catch (A) {
        return t(A instanceof Error ? A : Error(String(A))), {}
    }
}
