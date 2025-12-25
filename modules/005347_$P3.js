function $P3(A, Q) {
    var B = 0;
    if (A.length > Q.length) B = A.length - Q.length;
    var G = Q.length;
    if (A.length < Q.length) G = A.length;
    var Z = Array(G),
        Y = 0;
    Z[0] = 0;
    for (var J = 1; J < G; J++) {
        if (Q[J] == Q[Y]) Z[J] = Z[Y];
        else Z[J] = Y;
        while (Y > 0 && Q[J] != Q[Y]) Y = Z[Y];
        if (Q[J] == Q[Y]) Y++
    }
    Y = 0;
    for (var X = B; X < A.length; X++) {
        while (Y > 0 && A[X] != Q[Y]) Y = Z[Y];
        if (A[X] == Q[Y]) Y++
    }
    return Y
}

