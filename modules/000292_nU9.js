function nU9(A) {
    var Q = dj0(A);
    if (Q.length == 1 && Q[0][2]) return LhA(Q[0][0], Q[0][1]);
    return function(B) {
        return B === A || uj0(B, A, Q)
    }
}
