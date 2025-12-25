function jzA(A, Q) {
    let B = this || n3A,
        G = Q || B,
        Z = HX.from(G.headers),
        Y = G.data;
    return o1.forEach(A, function(X) {
        Y = X.call(B, Y, Z.normalize(), Q ? Q.status : void 0)
    }), Z.normalize(), Y
}
