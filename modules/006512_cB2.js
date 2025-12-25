var cB2 = U((G8Z, pB2) => {
    var c05 = Sw().fromCallback,
        mB2 = LA("path"),
        ca = nD(),
        dB2 = zP();

    function l05(A, Q) {
        function B() {
            ca.writeFile(A, "", (G) => {
                if (G) return Q(G);
                Q()
            })
        }
        ca.stat(A, (G, Z) => {
            if (!G && Z.isFile()) return Q();
            let Y = mB2.dirname(A);
            ca.stat(Y, (J, X) => {
                if (J) {
                    if (J.code === "ENOENT") return dB2.mkdirs(Y, (I) => {
                        if (I) return Q(I);
                        B()
                    });
                    return Q(J)
                }
                if (X.isDirectory()) B();
                else ca.readdir(Y, (I) => {
                    if (I) return Q(I)
                })
            })
        })
    }

    function i05(A) {
        let Q;
        try {
            Q = ca.statSync(A)
        } catch {}
        if (Q && Q.isFile()) return;
        let B = mB2.dirname(A);
        try {
            if (!ca.statSync(B).isDirectory()) ca.readdirSync(B)
        } catch (G) {
            if (G && G.code === "ENOENT") dB2.mkdirsSync(B);
            else throw G
        }
        ca.writeFileSync(A, "")
    }
    pB2.exports = {
        createFile: c05(l05),
        createFileSync: i05
    }
});
