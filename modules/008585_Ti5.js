function Ti5(A, Q) {
    switch (A) {
        case 0:
        case 1:
            return Q.toString();
        case 2:
            return _i5[Q - 1];
        case 3:
            return ji5[Q - 1];
        default:
            return Q.toString()
    }
}
