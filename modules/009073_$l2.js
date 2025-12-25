function $l2(A, Q) {
    if (Q.length === 0) return [{
        text: A,
        start: 0
    }];
    let B = [...Q].sort((Y, J) => {
            if (Y.start !== J.start) return Y.start - J.start;
            return J.priority - Y.priority
        }),
        G = [],
        Z = [];
    for (let Y of B) {
        if (Y.start === Y.end) continue;
        if (!Z.some((X) => Y.start >= X.start && Y.start < X.end || Y.end > X.start && Y.end <= X.end || Y.start <= X.start && Y.end >= X.end)) G.push(Y), Z.push({
            start: Y.start,
            end: Y.end
        })
    }
    return new Ul2(A).segment(G)
}
