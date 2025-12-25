var Ky2 = U((svZ, Wy2) => {
    var Xy2 = NHA(),
        bh5 = FyA(),
        fh5 = MD0(),
        LyA = G_(),
        {
            isHandledError: hh5
        } = YS();
    Wy2.exports = gh5;

    function gh5(A, Q) {
        if (!Q.resolve.external) return Promise.resolve();
        try {
            let B = XF0(A.schema, A.$refs._root$Ref.path + "#", A.$refs, Q);
            return Promise.all(B)
        } catch (B) {
            return Promise.reject(B)
        }
    }

    function XF0(A, Q, B, G, Z) {
        Z = Z || new Set;
        let Y = [];
        if (A && typeof A === "object" && !ArrayBuffer.isView(A) && !Z.has(A))
            if (Z.add(A), Xy2.isExternal$Ref(A)) Y.push(Iy2(A, Q, B, G));
            else
                for (let J of Object.keys(A)) {
                    let X = bh5.join(Q, J),
                        I = A[J];
                    if (Xy2.isExternal$Ref(I)) Y.push(Iy2(I, X, B, G));
                    else Y = Y.concat(XF0(I, X, B, G, Z))
                }
        return Y
    }
    async function Iy2(A, Q, B, G) {
        let Z = LyA.resolve(Q, A.$ref),
            Y = LyA.stripHash(Z);
        if (A = B._$refs[Y], A) return Promise.resolve(A.value);
        try {
            let J = await fh5(Z, B, G),
                X = XF0(J, Y + "#", B, G);
            return Promise.all(X)
        } catch (J) {
            if (!G.continueOnError || !hh5(J)) throw J;
            if (B._$refs[Y]) J.source = decodeURI(LyA.stripHash(Q)), J.path = LyA.safePointerToPath(LyA.getHash(Q));
            return []
        }
    }
});
