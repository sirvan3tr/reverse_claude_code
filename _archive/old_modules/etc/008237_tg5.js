function tg5(A, Q) {
    if (!A.startsWith("mcp__")) return;
    let B = jF(A);
    if (!B) return;
    let G = Q.find((Z) => Z.name === B.serverName);
    if (G?.type === "connected") return G.config.type ?? "stdio";
    return
}
