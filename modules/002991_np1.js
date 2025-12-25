function np1(A, Q) {
    var B = A.length;
    A.push(Q);
    A: for (; 0 < B;) {
        var G = B - 1 >>> 1,
            Z = A[G];
        if (0 < esA(Z, Q)) A[G] = Q, A[B] = Z, B = G;
        else break A
    }
}

