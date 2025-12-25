function zq9(A, Q, B) {
    switch (B.length) {
        case 0:
            return A.call(Q);
        case 1:
            return A.call(Q, B[0]);
        case 2:
            return A.call(Q, B[0], B[1]);
        case 3:
            return A.call(Q, B[0], B[1], B[2])
    }
    return A.apply(Q, B)
}
