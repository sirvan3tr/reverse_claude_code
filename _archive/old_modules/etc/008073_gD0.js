var gD0 = U((fvZ, sS2) => {
    var Ob5 = Nz(),
        oS2 = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),
        rS2 = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");

    function Mb5(A) {
        if (A === null) return !1;
        if (oS2.exec(A) !== null) return !0;
        if (rS2.exec(A) !== null) return !0;
        return !1
    }

    function Rb5(A) {
        var Q, B, G, Z, Y, J, X, I = 0,
            W = null,
            K, V, H;
        if (Q = oS2.exec(A), Q === null) Q = rS2.exec(A);
        if (Q === null) throw Error("Date resolve error");
        if (B = +Q[1], G = +Q[2] - 1, Z = +Q[3], !Q[4]) return new Date(Date.UTC(B, G, Z));
        if (Y = +Q[4], J = +Q[5], X = +Q[6], Q[7]) {
            I = Q[7].slice(0, 3);
            while (I.length < 3) I += "0";
            I = +I
        }
        if (Q[9]) {
            if (K = +Q[10], V = +(Q[11] || 0), W = (K * 60 + V) * 60000, Q[9] === "-") W = -W
        }
        if (H = new Date(Date.UTC(B, G, Z, Y, J, X, I)), W) H.setTime(H.getTime() - W);
        return H
    }

    function _b5(A) {
        return A.toISOString()
    }
    sS2.exports = new Ob5("tag:yaml.org,2002:timestamp", {
        kind: "scalar",
        resolve: Mb5,
        construct: Rb5,
        instanceOf: Date,
        represent: _b5
    })
});
