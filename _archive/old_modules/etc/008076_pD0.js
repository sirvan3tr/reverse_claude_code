var pD0 = U((uvZ, Ax2) => {
    var kb5 = Nz(),
        bb5 = Object.prototype.hasOwnProperty,
        fb5 = Object.prototype.toString;

    function hb5(A) {
        if (A === null) return !0;
        var Q = [],
            B, G, Z, Y, J, X = A;
        for (B = 0, G = X.length; B < G; B += 1) {
            if (Z = X[B], J = !1, fb5.call(Z) !== "[object Object]") return !1;
            for (Y in Z)
                if (bb5.call(Z, Y))
                    if (!J) J = !0;
                    else return !1;
            if (!J) return !1;
            if (Q.indexOf(Y) === -1) Q.push(Y);
            else return !1
        }
        return !0
    }

    function gb5(A) {
        return A !== null ? A : []
    }
    Ax2.exports = new kb5("tag:yaml.org,2002:omap", {
        kind: "sequence",
        resolve: hb5,
        construct: gb5
    })
});
