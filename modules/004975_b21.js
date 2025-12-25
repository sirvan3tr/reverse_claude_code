var b21 = U((ThG, uhB) => {
    var uO3 = Zz(),
        ghB = lRA(),
        {
            ANY: mO3
        } = ghB,
        dO3 = HR(),
        pO3 = nRA(),
        fhB = pRA(),
        hhB = P21(),
        cO3 = x21(),
        lO3 = S21(),
        iO3 = (A, Q, B, G) => {
            A = new uO3(A, G), Q = new dO3(Q, G);
            let Z, Y, J, X, I;
            switch (B) {
                case ">":
                    Z = fhB, Y = cO3, J = hhB, X = ">", I = ">=";
                    break;
                case "<":
                    Z = hhB, Y = lO3, J = fhB, X = "<", I = "<=";
                    break;
                default:
                    throw TypeError('Must provide a hilo val of "<" or ">"')
            }
            if (pO3(A, Q, G)) return !1;
            for (let W = 0; W < Q.set.length; ++W) {
                let K = Q.set[W],
                    V = null,
                    H = null;
                if (K.forEach((D) => {
                        if (D.semver === mO3) D = new ghB(">=0.0.0");
                        if (V = V || D, H = H || D, Z(D.semver, V.semver, G)) V = D;
                        else if (J(D.semver, H.semver, G)) H = D
                    }), V.operator === X || V.operator === I) return !1;
                if ((!H.operator || H.operator === X) && Y(A, H.semver)) return !1;
                else if (H.operator === I && J(A, H.semver)) return !1
            }
            return !0
        };
    uhB.exports = iO3
});
