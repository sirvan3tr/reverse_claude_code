function mZ7(A) {
    if (A.length === 0) return {
        currentStreak: 0,
        longestStreak: 0,
        currentStreakStart: null,
        longestStreakStart: null,
        longestStreakEnd: null
    };
    let Q = new Date;
    Q.setHours(0, 0, 0, 0);
    let B = 0,
        G = null,
        Z = new Date(Q),
        Y = new Set(A.map((W) => W.date));
    while (!0) {
        let W = td(Z);
        if (!Y.has(W)) break;
        B++, G = W, Z.setDate(Z.getDate() - 1)
    }
    let J = 0,
        X = null,
        I = null;
    if (A.length > 0) {
        let W = Array.from(Y).sort(),
            K = 1,
            V = W[0];
        for (let H = 1; H < W.length; H++) {
            let D = new Date(W[H - 1]),
                F = new Date(W[H]);
            if (Math.round((F.getTime() - D.getTime()) / 86400000) === 1) K++;
            else {
                if (K > J) J = K, X = V, I = W[H - 1];
                K = 1, V = W[H]
            }
        }
        if (K > J) J = K, X = V, I = W[W.length - 1]
    }
    return {
        currentStreak: B,
        longestStreak: J,
        currentStreakStart: G,
        longestStreakStart: X,
        longestStreakEnd: I
    }
}

