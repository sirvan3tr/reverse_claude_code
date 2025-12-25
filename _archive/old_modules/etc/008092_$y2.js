var $y2 = U((evZ, Cy2) => {
    var KF0 = NHA(),
        Fy2 = FyA(),
        {
            ono: ch5
        } = Ur(),
        lh5 = G_();
    Cy2.exports = ih5;

    function ih5(A, Q) {
        let B = VF0(A.schema, A.$refs._root$Ref.path, "#", new Set, new Set, new Map, A.$refs, Q);
        A.$refs.circular = B.circular, A.schema = B.value
    }

    function VF0(A, Q, B, G, Z, Y, J, X) {
        let I, W = {
                value: A,
                circular: !1
            },
            K = X.dereference.excludedPathMatcher;
        if (X.dereference.circular === "ignore" || !Z.has(A)) {
            if (A && typeof A === "object" && !ArrayBuffer.isView(A) && !K(B)) {
                if (G.add(A), Z.add(A), KF0.isAllowed$Ref(A, X)) I = Ey2(A, Q, B, G, Z, Y, J, X), W.circular = I.circular, W.value = I.value;
                else
                    for (let V of Object.keys(A)) {
                        let H = Fy2.join(Q, V),
                            D = Fy2.join(B, V);
                        if (K(D)) continue;
                        let F = A[V],
                            E = !1;
                        if (KF0.isAllowed$Ref(F, X)) {
                            if (I = Ey2(F, H, D, G, Z, Y, J, X), E = I.circular, A[V] !== I.value) A[V] = I.value
                        } else if (!G.has(F)) {
                            if (I = VF0(F, H, D, G, Z, Y, J, X), E = I.circular, A[V] !== I.value) A[V] = I.value
                        } else E = zy2(H, J, X);
                        W.circular = W.circular || E
                    }
                G.delete(A)
            }
        }
        return W
    }

    function Ey2(A, Q, B, G, Z, Y, J, X) {
        let I = lh5.resolve(Q, A.$ref),
            W = Y.get(I);
        if (W) {
            let E = Object.keys(A);
            if (E.length > 1) {
                let z = {};
                for (let $ of E)
                    if ($ !== "$ref" && !($ in W.value)) z[$] = A[$];
                return {
                    circular: W.circular,
                    value: Object.assign({}, W.value, z)
                }
            }
            return W
        }
        let K = J._resolve(I, Q, X);
        if (K === null) return {
            circular: !1,
            value: null
        };
        let V = K.circular,
            H = V || G.has(K.value);
        H && zy2(Q, J, X);
        let D = KF0.dereference(A, K.value);
        if (!H) {
            let E = VF0(D, K.path, B, G, Z, Y, J, X);
            H = E.circular, D = E.value
        }
        if (H && !V && X.dereference.circular === "ignore") D = A;
        if (V) D.$ref = B;
        let F = {
            circular: H,
            value: D
        };
        if (Object.keys(A).length === 1) Y.set(I, F);
        return F
    }

    function zy2(A, Q, B) {
        if (Q.circular = !0, !B.dereference.circular) throw ch5.reference(`Circular $ref pointer found at ${A}`);
        return !0
    }
});
