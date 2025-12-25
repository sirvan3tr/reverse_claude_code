var lD0 = U((dvZ, Bx2) => {
    var cb5 = Nz(),
        lb5 = Object.prototype.hasOwnProperty;

    function ib5(A) {
        if (A === null) return !0;
        var Q, B = A;
        for (Q in B)
            if (lb5.call(B, Q)) {
                if (B[Q] !== null) return !1
            } return !0
    }

    function nb5(A) {
        return A !== null ? A : {}
    }
    Bx2.exports = new cb5("tag:yaml.org,2002:set", {
        kind: "mapping",
        resolve: ib5,
        construct: nb5
    })
});
