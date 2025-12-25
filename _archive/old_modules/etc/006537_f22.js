var f22 = U((z8Z, b22) => {
    var xQ5 = nD(),
        M70 = LA("path"),
        yQ5 = m31().copy,
        k22 = sTA().remove,
        vQ5 = zP().mkdirp,
        kQ5 = pa().pathExists,
        y22 = B2A();

    function bQ5(A, Q, B, G) {
        if (typeof B === "function") G = B, B = {};
        B = B || {};
        let Z = B.overwrite || B.clobber || !1;
        y22.checkPaths(A, Q, "move", B, (Y, J) => {
            if (Y) return G(Y);
            let {
                srcStat: X,
                isChangingCase: I = !1
            } = J;
            y22.checkParentPaths(A, X, Q, "move", (W) => {
                if (W) return G(W);
                if (fQ5(Q)) return v22(A, Q, Z, I, G);
                vQ5(M70.dirname(Q), (K) => {
                    if (K) return G(K);
                    return v22(A, Q, Z, I, G)
                })
            })
        })
    }

    function fQ5(A) {
        let Q = M70.dirname(A);
        return M70.parse(Q).root === Q
    }

    function v22(A, Q, B, G, Z) {
        if (G) return O70(A, Q, B, Z);
        if (B) return k22(Q, (Y) => {
            if (Y) return Z(Y);
            return O70(A, Q, B, Z)
        });
        kQ5(Q, (Y, J) => {
            if (Y) return Z(Y);
            if (J) return Z(Error("dest already exists."));
            return O70(A, Q, B, Z)
        })
    }

    function O70(A, Q, B, G) {
        xQ5.rename(A, Q, (Z) => {
            if (!Z) return G();
            if (Z.code !== "EXDEV") return G(Z);
            return hQ5(A, Q, B, G)
        })
    }

    function hQ5(A, Q, B, G) {
        yQ5(A, Q, {
            overwrite: B,
            errorOnExist: !0
        }, (Y) => {
            if (Y) return G(Y);
            return k22(A, G)
        })
    }
    b22.exports = bQ5
});
