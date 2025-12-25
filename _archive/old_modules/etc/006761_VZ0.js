function VZ0(A, Q) {
    hZ((B) => {
        let G = B.disabledMcpServers || [];
        if (Q) G = G.filter((Z) => Z !== A);
        else if (!G.includes(A)) G = [...G, A];
        return {
            ...B,
            disabledMcpServers: G
        }
    })
}
