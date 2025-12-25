var UsA = U((S9G, XeQ) => {
    var gT8 = aE(),
        JeQ = mqA(),
        {
            ANY: uT8
        } = JeQ,
        mT8 = RM(),
        dT8 = pqA(),
        ZeQ = gqA(),
        YeQ = DsA(),
        pT8 = EsA(),
        cT8 = FsA(),
        lT8 = (A, Q, B, G) => {
            A = new gT8(A, G), Q = new mT8(Q, G);
            let Z, Y, J, X, I;
            switch (B) {
                case ">":
                    Z = ZeQ, Y = pT8, J = YeQ, X = ">", I = ">=";
                    break;
                case "<":
                    Z = YeQ, Y = cT8, J = ZeQ, X = "<", I = "<=";
                    break;
                default:
                    throw TypeError('Must provide a hilo val of "<" or ">"')
            }
            if (dT8(A, Q, G)) return !1;
            for (let W = 0; W < Q.set.length; ++W) {
                let K = Q.set[W],
                    V = null,
                    H = null;
                if (K.forEach((D) => {
                        if (D.semver === uT8) D = new JeQ(">=0.0.0");
                        if (V = V || D, H = H || D, Z(D.semver, V.semver, G)) V = D;
                        else if (J(D.semver, H.semver, G)) H = D
                    }), V.operator === X || V.operator === I) return !1;
                if ((!H.operator || H.operator === X) && Y(A, H.semver)) return !1;
                else if (H.operator === I && J(A, H.semver)) return !1
            }
            return !0
        };
    XeQ.exports = lT8
});
