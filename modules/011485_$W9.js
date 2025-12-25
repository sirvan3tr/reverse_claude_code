function $W9(A, Q, B) {
    if (A.length < 2 || Q.length === 0) return null;
    let G = 7,
        Z = B - G,
        Y = Math.min(52, Math.max(20, Z)),
        J;
    if (A.length >= Y) J = A.slice(-Y);
    else {
        let F = Math.floor(Y / A.length);
        J = [];
        for (let E of A)
            for (let z = 0; z < F; z++) J.push(E)
    }
    let X = BT(b1().theme),
        I = [btA(X.suggestion), btA(X.success), btA(X.warning)],
        W = [],
        K = [],
        V = Q.slice(0, 3);
    for (let F = 0; F < V.length; F++) {
        let E = V[F],
            z = J.map(($) => $.tokensByModel[E] || 0);
        if (z.some(($) => $ > 0)) {
            W.push(z);
            let $ = [X.suggestion, X.success, X.warning];
            K.push({
                model: wC(E),
                coloredBullet: Iv(G1.bullet, $[F % $.length])
            })
        }
    }
    if (W.length === 0) return null;
    let H = EW9.plot(W, {
            height: 8,
            colors: I.slice(0, W.length),
            format: (F) => {
                let E;
                if (F >= 1e6) E = (F / 1e6).toFixed(1) + "M";
                else if (F >= 1000) E = (F / 1000).toFixed(0) + "k";
                else E = F.toFixed(0);
                return E.padStart(6)
            }
        }),
        D = NY7(J, J.length, G);
    return {
        chart: H,
        legend: K,
        xAxisLabels: D
    }
}

