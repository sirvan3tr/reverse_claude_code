function vo5(A, Q) {
    let B = [],
        G = !1,
        Z = (Y, J, X) => {
            if (!vL(Y)) return;
            if (!J[X]) B.push(Y);
            else {
                let I = J[X],
                    W = Y[I];
                if (!vL(W)) return;
                if (X === J.length - 1 && (Pb(W) || Xc2(W) || _o5(W))) B.push(Ro5(W));
                else if (_d(W)) {
                    G = !0;
                    for (let K = 0, V = W.length; K < V; K += 1) Z(W[K], J, X + 1)
                } else if (J.length) Z(W, J, X + 1)
            }
        };
    return Z(A, Pb(Q) ? Q.split(".") : Q, 0), G ? B : B[0]
}

