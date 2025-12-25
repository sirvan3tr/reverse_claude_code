var d22 = U((C8Z, m22) => {
    var g22 = nD(),
        _70 = LA("path"),
        gQ5 = m31().copySync,
        u22 = sTA().removeSync,
        uQ5 = zP().mkdirpSync,
        h22 = B2A();

    function mQ5(A, Q, B) {
        B = B || {};
        let G = B.overwrite || B.clobber || !1,
            {
                srcStat: Z,
                isChangingCase: Y = !1
            } = h22.checkPathsSync(A, Q, "move", B);
        if (h22.checkParentPathsSync(A, Z, Q, "move"), !dQ5(Q)) uQ5(_70.dirname(Q));
        return pQ5(A, Q, G, Y)
    }

    function dQ5(A) {
        let Q = _70.dirname(A);
        return _70.parse(Q).root === Q
    }

    function pQ5(A, Q, B, G) {
        if (G) return R70(A, Q, B);
        if (B) return u22(Q), R70(A, Q, B);
        if (g22.existsSync(Q)) throw Error("dest already exists.");
        return R70(A, Q, B)
    }

    function R70(A, Q, B) {
        try {
            g22.renameSync(A, Q)
        } catch (G) {
            if (G.code !== "EXDEV") throw G;
            return cQ5(A, Q, B)
        }
    }

    function cQ5(A, Q, B) {
        return gQ5(A, Q, {
            overwrite: B,
            errorOnExist: !0
        }), u22(A)
    }
    m22.exports = mQ5
});
