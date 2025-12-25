var cD0 = U((mvZ, Qx2) => {
    var ub5 = Nz(),
        mb5 = Object.prototype.toString;

    function db5(A) {
        if (A === null) return !0;
        var Q, B, G, Z, Y, J = A;
        Y = Array(J.length);
        for (Q = 0, B = J.length; Q < B; Q += 1) {
            if (G = J[Q], mb5.call(G) !== "[object Object]") return !1;
            if (Z = Object.keys(G), Z.length !== 1) return !1;
            Y[Q] = [Z[0], G[Z[0]]]
        }
        return !0
    }

    function pb5(A) {
        if (A === null) return [];
        var Q, B, G, Z, Y, J = A;
        Y = Array(J.length);
        for (Q = 0, B = J.length; Q < B; Q += 1) G = J[Q], Z = Object.keys(G), Y[Q] = [Z[0], G[Z[0]]];
        return Y
    }
    Qx2.exports = new ub5("tag:yaml.org,2002:pairs", {
        kind: "sequence",
        resolve: db5,
        construct: pb5
    })
});
