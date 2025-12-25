var oB2 = U((Z8Z, aB2) => {
    var n05 = Sw().fromCallback,
        lB2 = LA("path"),
        la = nD(),
        iB2 = zP(),
        a05 = pa().pathExists,
        {
            areIdentical: nB2
        } = B2A();

    function o05(A, Q, B) {
        function G(Z, Y) {
            la.link(Z, Y, (J) => {
                if (J) return B(J);
                B(null)
            })
        }
        la.lstat(Q, (Z, Y) => {
            la.lstat(A, (J, X) => {
                if (J) return J.message = J.message.replace("lstat", "ensureLink"), B(J);
                if (Y && nB2(X, Y)) return B(null);
                let I = lB2.dirname(Q);
                a05(I, (W, K) => {
                    if (W) return B(W);
                    if (K) return G(A, Q);
                    iB2.mkdirs(I, (V) => {
                        if (V) return B(V);
                        G(A, Q)
                    })
                })
            })
        })
    }

    function r05(A, Q) {
        let B;
        try {
            B = la.lstatSync(Q)
        } catch {}
        try {
            let Y = la.lstatSync(A);
            if (B && nB2(Y, B)) return
        } catch (Y) {
            throw Y.message = Y.message.replace("lstat", "ensureLink"), Y
        }
        let G = lB2.dirname(Q);
        if (la.existsSync(G)) return la.linkSync(A, Q);
        return iB2.mkdirsSync(G), la.linkSync(A, Q)
    }
    aB2.exports = {
        createLink: n05(o05),
        createLinkSync: r05
    }
});
