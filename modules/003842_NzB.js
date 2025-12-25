function NzB(A) {
    for (let G = 0; G < A.length - 1; G++) {
        if (A[G] === 10 && A[G + 1] === 10) return G + 2;
        if (A[G] === 13 && A[G + 1] === 13) return G + 2;
        if (A[G] === 13 && A[G + 1] === 10 && G + 3 < A.length && A[G + 2] === 13 && A[G + 3] === 10) return G + 4
    }
    return -1
}
