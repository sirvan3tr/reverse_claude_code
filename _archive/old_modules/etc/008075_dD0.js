var dD0 = U((gvZ, eS2) => {
    var Pb5 = Nz(),
        mD0 = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;

    function Sb5(A) {
        if (A === null) return !1;
        var Q, B, G = 0,
            Z = A.length,
            Y = mD0;
        for (B = 0; B < Z; B++) {
            if (Q = Y.indexOf(A.charAt(B)), Q > 64) continue;
            if (Q < 0) return !1;
            G += 6
        }
        return G % 8 === 0
    }

    function xb5(A) {
        var Q, B, G = A.replace(/[\r\n=]/g, ""),
            Z = G.length,
            Y = mD0,
            J = 0,
            X = [];
        for (Q = 0; Q < Z; Q++) {
            if (Q % 4 === 0 && Q) X.push(J >> 16 & 255), X.push(J >> 8 & 255), X.push(J & 255);
            J = J << 6 | Y.indexOf(G.charAt(Q))
        }
        if (B = Z % 4 * 6, B === 0) X.push(J >> 16 & 255), X.push(J >> 8 & 255), X.push(J & 255);
        else if (B === 18) X.push(J >> 10 & 255), X.push(J >> 2 & 255);
        else if (B === 12) X.push(J >> 4 & 255);
        return new Uint8Array(X)
    }

    function yb5(A) {
        var Q = "",
            B = 0,
            G, Z, Y = A.length,
            J = mD0;
        for (G = 0; G < Y; G++) {
            if (G % 3 === 0 && G) Q += J[B >> 18 & 63], Q += J[B >> 12 & 63], Q += J[B >> 6 & 63], Q += J[B & 63];
            B = (B << 8) + A[G]
        }
        if (Z = Y % 3, Z === 0) Q += J[B >> 18 & 63], Q += J[B >> 12 & 63], Q += J[B >> 6 & 63], Q += J[B & 63];
        else if (Z === 2) Q += J[B >> 10 & 63], Q += J[B >> 4 & 63], Q += J[B << 2 & 63], Q += J[64];
        else if (Z === 1) Q += J[B >> 2 & 63], Q += J[B << 4 & 63], Q += J[64], Q += J[64];
        return Q
    }

    function vb5(A) {
        return Object.prototype.toString.call(A) === "[object Uint8Array]"
    }
    eS2.exports = new Pb5("tag:yaml.org,2002:binary", {
        kind: "scalar",
        resolve: Sb5,
        construct: xb5,
        predicate: vb5,
        represent: yb5
    })
});
