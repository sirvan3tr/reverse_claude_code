var Di1 = U((_KG, iHB) => {
    var Hi1 = Vi1(),
        K03 = lHB(),
        yYA = {},
        V03 = Object.keys(Hi1);

    function H03(A) {
        let Q = function(...B) {
            let G = B[0];
            if (G === void 0 || G === null) return G;
            if (G.length > 1) B = G;
            return A(B)
        };
        if ("conversion" in A) Q.conversion = A.conversion;
        return Q
    }

    function D03(A) {
        let Q = function(...B) {
            let G = B[0];
            if (G === void 0 || G === null) return G;
            if (G.length > 1) B = G;
            let Z = A(B);
            if (typeof Z === "object")
                for (let Y = Z.length, J = 0; J < Y; J++) Z[J] = Math.round(Z[J]);
            return Z
        };
        if ("conversion" in A) Q.conversion = A.conversion;
        return Q
    }
    V03.forEach((A) => {
        yYA[A] = {}, Object.defineProperty(yYA[A], "channels", {
            value: Hi1[A].channels
        }), Object.defineProperty(yYA[A], "labels", {
            value: Hi1[A].labels
        });
        let Q = K03(A);
        Object.keys(Q).forEach((G) => {
            let Z = Q[G];
            yYA[A][G] = D03(Z), yYA[A][G].raw = H03(Z)
        })
    });
    iHB.exports = yYA
});
