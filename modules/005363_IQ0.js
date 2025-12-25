function IQ0(A, Q, B, G, Z) {
    if (Q = Q || [], B = B || [], G) A = G(Z, A);
    var Y;
    for (Y = 0; Y < Q.length; Y += 1)
        if (Q[Y] === A) return B[Y];
    var J;
    if (Object.prototype.toString.call(A) === "[object Array]") {
        Q.push(A), J = Array(A.length), B.push(J);
        for (Y = 0; Y < A.length; Y += 1) J[Y] = IQ0(A[Y], Q, B, G, Z);
        return Q.pop(), B.pop(), J
    }
    if (A && A.toJSON) A = A.toJSON();
    if (JQ0(A) === "object" && A !== null) {
        Q.push(A), J = {}, B.push(J);
        var X = [],
            I;
        for (I in A)
            if (Object.prototype.hasOwnProperty.call(A, I)) X.push(I);
        X.sort();
        for (Y = 0; Y < X.length; Y += 1) I = X[Y], J[I] = IQ0(A[I], Q, B, G, I);
        Q.pop(), B.pop()
    } else J = A;
    return J
}

