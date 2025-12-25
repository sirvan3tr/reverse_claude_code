function TP3(A) {
    var Q = A.endsWith(`
`),
        B = A.split(`
`).map(function(G) {
            return G + `
`
        });
    if (Q) B.pop();
    else B.push(B.pop().slice(0, -1));
    return B
}
