function N12(A) {
    let Q = [...A.values()],
        B = new Set(Q.map((J) => J.parentUuid)),
        G = Q.filter((J) => !B.has(J.uuid));
    if (G.length === 0) return null;
    let Z = G.sort((J, X) => new Date(X.timestamp).getTime() - new Date(J.timestamp).getTime())[0],
        Y = VWA(A, Z);
    return Y.length > 0 ? Y : null
}

