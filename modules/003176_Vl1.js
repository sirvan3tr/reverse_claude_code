function Vl1(A, Q) {
    let B = [],
        G = A.cells,
        Z = Q.cells,
        Y = A.width,
        J = Q.width,
        X = A.height,
        I = Q.height,
        W;
    if (Y === 0 && X === 0) W = {
        x: 0,
        y: 0,
        width: J,
        height: I
    };
    else if (Q.damage) {
        if (W = Q.damage, A.damage) W = uNA(W, A.damage)
    } else if (A.damage) W = A.damage;
    else W = {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    };
    if (X > I) W = uNA(W, {
        x: 0,
        y: I,
        width: Y,
        height: X - I
    });
    if (Y > J) W = uNA(W, {
        x: J,
        y: 0,
        width: Y - J,
        height: X
    });
    let K = Math.max(X, I),
        V = Math.max(Y, J),
        H = Math.min(W.y + W.height, K),
        D = Math.min(W.x + W.width, V);
    for (let F = W.y; F < H; F++)
        for (let E = W.x; E < D; E++) {
            let z = F < X && E < Y ? G[F * Y + E] : void 0,
                $ = F < I && E < J ? Z[F * J + E] : void 0;
            if (z === $) continue;
            if (z && $ && Xt8(z, $)) continue;
            if (!z && $ && Kl1(Q, $)) continue;
            B.push([{
                x: E,
                y: F
            }, z, $])
        }
    return B
}
