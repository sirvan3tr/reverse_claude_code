var feQ = U((keQ) => {
    Object.defineProperty(keQ, "__esModule", {
        value: !0
    });
    keQ.isCompatible = keQ._makeCompatibilityCheck = void 0;
    var cP8 = om1(),
        yeQ = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;

    function veQ(A) {
        let Q = new Set([A]),
            B = new Set,
            G = A.match(yeQ);
        if (!G) return () => !1;
        let Z = {
            major: +G[1],
            minor: +G[2],
            patch: +G[3],
            prerelease: G[4]
        };
        if (Z.prerelease != null) return function(I) {
            return I === A
        };

        function Y(X) {
            return B.add(X), !1
        }

        function J(X) {
            return Q.add(X), !0
        }
        return function(I) {
            if (Q.has(I)) return !0;
            if (B.has(I)) return !1;
            let W = I.match(yeQ);
            if (!W) return Y(I);
            let K = {
                major: +W[1],
                minor: +W[2],
                patch: +W[3],
                prerelease: W[4]
            };
            if (K.prerelease != null) return Y(I);
            if (Z.major !== K.major) return Y(I);
            if (Z.major === 0) {
                if (Z.minor === K.minor && Z.patch <= K.patch) return J(I);
                return Y(I)
            }
            if (Z.minor <= K.minor) return J(I);
            return Y(I)
        }
    }
    keQ._makeCompatibilityCheck = veQ;
    keQ.isCompatible = veQ(cP8.VERSION)
});
