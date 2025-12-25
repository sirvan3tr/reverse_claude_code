function NY7(A, Q, B) {
    if (A.length === 0) return "";
    let G = Math.min(4, Math.max(2, Math.floor(A.length / 8))),
        Z = A.length - 6,
        Y = Math.floor(Z / (G - 1)) || 1,
        J = [];
    for (let W = 0; W < G; W++) {
        let K = Math.min(W * Y, A.length - 1),
            H = new Date(A[K].date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric"
            });
        J.push({
            pos: K,
            label: H
        })
    }
    let X = " ".repeat(B),
        I = 0;
    for (let {
            pos: W,
            label: K
        }
        of J) {
        let V = Math.max(1, W - I);
        X += " ".repeat(V) + K, I = W + K.length
    }
    return X
}
