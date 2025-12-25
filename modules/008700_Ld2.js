function Ld2(A) {
    let Q = A.trim();
    if (!Q.startsWith("/")) return null;
    let G = Q.slice(1).split(" ");
    if (!G[0]) return null;
    let Z = G[0],
        Y = !1,
        J = 1;
    if (G.length > 1 && G[1] === "(MCP)") Z = Z + " (MCP)", Y = !0, J = 2;
    let X = G.slice(J).join(" ");
    return {
        commandName: Z,
        args: X,
        isMcp: Y
    }
}

