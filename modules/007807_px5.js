function px5(A) {
    let Q = A.match(/^([^#]+)(?:#L(\d+)(?:-(\d+))?)?$/);
    if (!Q) return {
        filename: A
    };
    let [, B, G, Z] = Q, Y = G ? parseInt(G, 10) : void 0, J = Z ? parseInt(Z, 10) : Y;
    return {
        filename: B ?? A,
        lineStart: Y,
        lineEnd: J
    }
}

