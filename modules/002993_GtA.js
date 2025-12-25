function GtA(A) {
    if (A.length === 0) return null;
    var Q = A[0],
        B = A.pop();
    if (B !== Q) {
        A[0] = B;
        A: for (var G = 0, Z = A.length, Y = Z >>> 1; G < Y;) {
            var J = 2 * (G + 1) - 1,
                X = A[J],
                I = J + 1,
                W = A[I];
            if (0 > esA(X, B)) I < Z && 0 > esA(W, X) ? (A[G] = W, A[I] = B, G = I) : (A[G] = X, A[J] = B, G = J);
            else if (I < Z && 0 > esA(W, B)) A[G] = W, A[I] = B, G = I;
            else break A
        }
    }
    return Q
}

