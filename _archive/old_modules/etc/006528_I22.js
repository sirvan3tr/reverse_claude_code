var I22 = U((X8Z, X22) => {
    var BQ5 = Sw().fromCallback,
        B22 = LA("path"),
        CP = Q2A(),
        G22 = zP(),
        GQ5 = G22.mkdirs,
        ZQ5 = G22.mkdirsSync,
        Z22 = sB2(),
        YQ5 = Z22.symlinkPaths,
        JQ5 = Z22.symlinkPathsSync,
        Y22 = A22(),
        XQ5 = Y22.symlinkType,
        IQ5 = Y22.symlinkTypeSync,
        WQ5 = pa().pathExists,
        {
            areIdentical: J22
        } = B2A();

    function KQ5(A, Q, B, G) {
        G = typeof B === "function" ? B : G, B = typeof B === "function" ? !1 : B, CP.lstat(Q, (Z, Y) => {
            if (!Z && Y.isSymbolicLink()) Promise.all([CP.stat(A), CP.stat(Q)]).then(([J, X]) => {
                if (J22(J, X)) return G(null);
                Q22(A, Q, B, G)
            });
            else Q22(A, Q, B, G)
        })
    }

    function Q22(A, Q, B, G) {
        YQ5(A, Q, (Z, Y) => {
            if (Z) return G(Z);
            A = Y.toDst, XQ5(Y.toCwd, B, (J, X) => {
                if (J) return G(J);
                let I = B22.dirname(Q);
                WQ5(I, (W, K) => {
                    if (W) return G(W);
                    if (K) return CP.symlink(A, Q, X, G);
                    GQ5(I, (V) => {
                        if (V) return G(V);
                        CP.symlink(A, Q, X, G)
                    })
                })
            })
        })
    }

    function VQ5(A, Q, B) {
        let G;
        try {
            G = CP.lstatSync(Q)
        } catch {}
        if (G && G.isSymbolicLink()) {
            let X = CP.statSync(A),
                I = CP.statSync(Q);
            if (J22(X, I)) return
        }
        let Z = JQ5(A, Q);
        A = Z.toDst, B = IQ5(Z.toCwd, B);
        let Y = B22.dirname(Q);
        if (CP.existsSync(Y)) return CP.symlinkSync(A, Q, B);
        return ZQ5(Y), CP.symlinkSync(A, Q, B)
    }
    X22.exports = {
        createSymlink: BQ5(KQ5),
        createSymlinkSync: VQ5
    }
});
