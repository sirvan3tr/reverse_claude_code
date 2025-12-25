var Dy2 = U((tvZ, Hy2) => {
    var ZX1 = NHA(),
        OyA = FyA(),
        IF0 = G_();
    Hy2.exports = uh5;

    function uh5(A, Q) {
        let B = [];
        WF0(A, "schema", A.$refs._root$Ref.path + "#", "#", 0, B, A.$refs, Q), mh5(B)
    }

    function WF0(A, Q, B, G, Z, Y, J, X) {
        let I = Q === null ? A : A[Q];
        if (I && typeof I === "object" && !ArrayBuffer.isView(I))
            if (ZX1.isAllowed$Ref(I)) Vy2(A, Q, B, G, Z, Y, J, X);
            else {
                let W = Object.keys(I).sort((K, V) => {
                    if (K === "definitions") return -1;
                    else if (V === "definitions") return 1;
                    else return K.length - V.length
                });
                for (let K of W) {
                    let V = OyA.join(B, K),
                        H = OyA.join(G, K),
                        D = I[K];
                    if (ZX1.isAllowed$Ref(D)) Vy2(I, K, B, H, Z, Y, J, X);
                    else WF0(I, K, V, H, Z, Y, J, X)
                }
            }
    }

    function Vy2(A, Q, B, G, Z, Y, J, X) {
        let I = Q === null ? A : A[Q],
            W = IF0.resolve(B, I.$ref),
            K = J._resolve(W, G, X);
        if (K === null) return;
        let V = OyA.parse(G).length,
            H = IF0.stripHash(K.path),
            D = IF0.getHash(K.path),
            F = H !== J._root$Ref.path,
            E = ZX1.isExtended$Ref(I);
        Z += K.indirections;
        let z = dh5(Y, A, Q);
        if (z)
            if (V < z.depth || Z < z.indirections) ph5(Y, z);
            else return;
        if (Y.push({
                $ref: I,
                parent: A,
                key: Q,
                pathFromRoot: G,
                depth: V,
                file: H,
                hash: D,
                value: K.value,
                circular: K.circular,
                extended: E,
                external: F,
                indirections: Z
            }), !z) WF0(K.value, null, K.path, G, Z + 1, Y, J, X)
    }

    function mh5(A) {
        A.sort((Z, Y) => {
            if (Z.file !== Y.file) return Z.file < Y.file ? -1 : 1;
            else if (Z.hash !== Y.hash) return Z.hash < Y.hash ? -1 : 1;
            else if (Z.circular !== Y.circular) return Z.circular ? -1 : 1;
            else if (Z.extended !== Y.extended) return Z.extended ? 1 : -1;
            else if (Z.indirections !== Y.indirections) return Z.indirections - Y.indirections;
            else if (Z.depth !== Y.depth) return Z.depth - Y.depth;
            else {
                let J = Z.pathFromRoot.lastIndexOf("/definitions"),
                    X = Y.pathFromRoot.lastIndexOf("/definitions");
                if (J !== X) return X - J;
                else return Z.pathFromRoot.length - Y.pathFromRoot.length
            }
        });
        let Q, B, G;
        for (let Z of A)
            if (!Z.external) Z.$ref.$ref = Z.hash;
            else if (Z.file === Q && Z.hash === B) Z.$ref.$ref = G;
        else if (Z.file === Q && Z.hash.indexOf(B + "/") === 0) Z.$ref.$ref = OyA.join(G, OyA.parse(Z.hash.replace(B, "#")));
        else if (Q = Z.file, B = Z.hash, G = Z.pathFromRoot, Z.$ref = Z.parent[Z.key] = ZX1.dereference(Z.$ref, Z.value), Z.circular) Z.$ref.$ref = Z.pathFromRoot
    }

    function dh5(A, Q, B) {
        for (let G = 0; G < A.length; G++) {
            let Z = A[G];
            if (Z.parent === Q && Z.key === B) return Z
        }
    }

    function ph5(A, Q) {
        let B = A.indexOf(Q);
        A.splice(B, 1)
    }
});
