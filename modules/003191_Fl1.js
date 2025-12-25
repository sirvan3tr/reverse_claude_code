function Fl1(A, Q, B) {
    let G = Q.progress,
        Z = B.progress;
    if (!(G?.state !== Z?.state || G?.percentage !== Z?.percentage)) return A;
    if (Z) return [...A, {
        type: "progress",
        state: Z
    }];
    else if (G) return [...A, {
        type: "progress",
        state: {
            state: "completed",
            percentage: 0
        }
    }];
    return A
}

