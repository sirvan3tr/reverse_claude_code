function vD1(A, {
    pattern: Q,
    ignoreCase: B
}) {
    let G;
    try {
        G = new RegExp(Q, B ? "i" : "")
    } catch (J) {
        throw Error(`Invalid regex pattern: ${J instanceof Error?J.message:String(J)}`)
    }
    let Z = A.filter((J) => J.name.startsWith("mcp__")),
        Y = [];
    for (let J of Z) {
        let X = jF(J.name),
            I = X?.serverName || "unknown",
            W = X?.toolName || J.name,
            K = typeof J.description === "string" ? J.description : "";
        if (G.test(W) || G.test(K)) Y.push({
            server: I,
            name: W,
            fullName: J.name,
            description: K
        })
    }
    return Y
}
