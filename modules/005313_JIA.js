function JIA(A) {
    let Q = `${W_A()}/`,
        B = ".output";
    if (A.startsWith(Q) && A.endsWith(".output")) {
        let G = A.slice(Q.length, -7);
        if (G.length > 0 && G.length <= 20 && /^[a-zA-Z0-9_-]+$/.test(G)) return G
    }
    return null
}

