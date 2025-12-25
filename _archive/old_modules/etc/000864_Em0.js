var Em0 = U((YR7, Fm0) => {
    Fm0.exports = Dm0;
    Dm0.sync = $d9;
    var Vm0 = LA("fs");

    function Cd9(A, Q) {
        var B = Q.pathExt !== void 0 ? Q.pathExt : process.env.PATHEXT;
        if (!B) return !0;
        if (B = B.split(";"), B.indexOf("") !== -1) return !0;
        for (var G = 0; G < B.length; G++) {
            var Z = B[G].toLowerCase();
            if (Z && A.substr(-Z.length).toLowerCase() === Z) return !0
        }
        return !1
    }

    function Hm0(A, Q, B) {
        if (!A.isSymbolicLink() && !A.isFile()) return !1;
        return Cd9(Q, B)
    }

    function Dm0(A, Q, B) {
        Vm0.stat(A, function(G, Z) {
            B(G, G ? !1 : Hm0(Z, A, Q))
        })
    }

    function $d9(A, Q) {
        return Hm0(Vm0.statSync(A), A, Q)
    }
});
