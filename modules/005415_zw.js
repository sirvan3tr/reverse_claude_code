function zw(A, Q) {
    return Q.map((B) => {
        var G;
        return (G = B).path ?? (G.path = []), B.path.unshift(A), B
    })
}

