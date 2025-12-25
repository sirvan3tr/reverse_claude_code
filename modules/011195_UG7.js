function UG7(A) {
    let Q = new Map;
    return A.forEach((B) => {
        if (J_(B)) {
            let G = jF(B.name);
            if (G?.serverName) {
                let Z = Q.get(G.serverName) || [];
                Z.push(B), Q.set(G.serverName, Z)
            }
        }
    }), Array.from(Q.entries()).map(([B, G]) => ({
        serverName: B,
        tools: G
    })).sort((B, G) => B.serverName.localeCompare(G.serverName))
}

