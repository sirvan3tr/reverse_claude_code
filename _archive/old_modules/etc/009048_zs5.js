function zs5(A, Q, B = !1) {
    if (!Q && !B) return [];
    let Z = A.filter((J) => J.name !== "ide").map((J) => {
        let X = J.type !== "disabled",
            I = X ? "✓" : "○",
            W = X ? "enabled" : "disabled";
        return {
            type: "mcp_server",
            displayText: `${I} [mcp] ${J.name}`,
            description: `${W} (⏎ to toggle)`,
            serverName: J.name,
            enabled: X
        }
    });
    if (!Q) return Z;
    let Y = Q.toLowerCase();
    return Z.filter((J) => J.serverName.toLowerCase().includes(Y))
}
