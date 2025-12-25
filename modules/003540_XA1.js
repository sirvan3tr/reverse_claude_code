function XA1(A) {
    let Q = /\[(Pasted text|Image|\.\.\.Truncated text) #(\d+)(?: \+\d+ lines)?(\.)*\]/g;
    return [...A.matchAll(Q)].map((G) => ({
        id: parseInt(G[2] || "0"),
        match: G[0]
    })).filter((G) => G.id > 0)
}

