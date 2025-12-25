function W63(A, Q) {
    for (let Z = Q ?? 0; Z < A.length; Z++) {
        if (A[Z] === 10) return {
            preceding: Z,
            index: Z + 1,
            carriage: !1
        };
        if (A[Z] === 13) return {
            preceding: Z,
            index: Z + 1,
            carriage: !0
        }
    }
    return null
}

