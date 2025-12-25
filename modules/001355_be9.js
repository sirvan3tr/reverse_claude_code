function be9(A, Q, B) {
    var G = -1,
        Z = Ss0,
        Y = A.length,
        J = !0,
        X = [],
        I = X;
    if (B) J = !1, Z = at0;
    else if (Y >= ke9) {
        var W = Q ? null : Le0(A);
        if (W) return X8A(W);
        J = !1, Z = tfA, I = new sfA
    } else I = Q ? [] : X;
    A: while (++G < Y) {
        var K = A[G],
            V = Q ? Q(K) : K;
        if (K = B || K !== 0 ? K : 0, J && V === V) {
            var H = I.length;
            while (H--)
                if (I[H] === V) continue A;
            if (Q) I.push(V);
            X.push(K)
        } else if (!Z(I, V, B)) {
            if (I !== X) I.push(V);
            X.push(K)
        }
    }
    return X
}
