function VvB(A, Q) {
    let B = {
            propertyFound: !1
        },
        G = 0;
    for (; G < Q.length; ++G) {
        let Z = Q[G];
        if (A && Z in A) A = A[Z];
        else break
    }
    if (G === Q.length) B.propertyValue = A, B.propertyFound = !0;
    return B
}

