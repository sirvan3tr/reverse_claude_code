function os9(A) {
    var Q = A.length,
        B = new A.constructor(Q);
    if (Q && typeof A[0] == "string" && as9.call(A, "index")) B.index = A.index, B.input = A.input;
    return B
}
