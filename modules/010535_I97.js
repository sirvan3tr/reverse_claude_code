function I97(A) {
    for (let Q = A.length - 1; Q >= 0; Q--) {
        let B = A[Q];
        if (B && Xm(B)) return Q
    }
    return -1
}

