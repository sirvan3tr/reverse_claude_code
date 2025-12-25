async function i47(A, Q) {
    let B = Q?.ide;
    if (!B || B.type !== "sse-ide" && B.type !== "ws-ide") return null;
    for (let G of A)
        if (G.url === B.url) return G;
    return null
}

