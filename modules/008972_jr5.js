function jr5(A, Q) {
    let B = Math.min(A.length, Q.length),
        G = 0;
    while (G < B && A[G] === Q[G]) G++;
    return A.substring(0, G)
}

