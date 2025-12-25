var A22 = U((J8Z, eB2) => {
    var tB2 = nD();

    function AQ5(A, Q, B) {
        if (B = typeof Q === "function" ? Q : B, Q = typeof Q === "function" ? !1 : Q, Q) return B(null, Q);
        tB2.lstat(A, (G, Z) => {
            if (G) return B(null, "file");
            Q = Z && Z.isDirectory() ? "dir" : "file", B(null, Q)
        })
    }

    function QQ5(A, Q) {
        let B;
        if (Q) return Q;
        try {
            B = tB2.lstatSync(A)
        } catch {
            return "file"
        }
        return B && B.isDirectory() ? "dir" : "file"
    }
    eB2.exports = {
        symlinkType: AQ5,
        symlinkTypeSync: QQ5
    }
});
