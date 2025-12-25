function rC9(A) {
    var Q = -1,
        B = Array(A.size);
    return A.forEach(function(G, Z) {
        B[++Q] = [Z, G]
    }), B
}
