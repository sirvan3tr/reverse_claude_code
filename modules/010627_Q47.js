async function Q47(A) {
    let Q = await Promise.all(A.map(async (G) => {
            try {
                let Z = await s81(G);
                if (Z && Z.length > 0) return {
                    agentId: G,
                    transcript: Z
                };
                return null
            } catch {
                return null
            }
        })),
        B = {};
    for (let G of Q)
        if (G) B[G.agentId] = G.transcript;
    return B
}

