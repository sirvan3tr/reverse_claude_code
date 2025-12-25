function em5(A) {
    if (!A) return;
    for (let Q = A.length - 1; Q >= 0; Q--) {
        let B = A[Q];
        if (B?.type === "setMode") return B.mode
    }
    return
}

