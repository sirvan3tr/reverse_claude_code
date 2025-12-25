function DU9(A, Q) {
    var B = HG(A),
        G = !B && gf(A),
        Z = !B && !G && $x(A),
        Y = !B && !G && !Z && H8A(A),
        J = B || G || Z || Y,
        X = J ? Xj0(A.length, String) : [],
        I = X.length;
    for (var W in A)
        if ((Q || HU9.call(A, W)) && !(J && (W == "length" || Z && (W == "offset" || W == "parent") || Y && (W == "buffer" || W == "byteLength" || W == "byteOffset") || np(W, I)))) X.push(W);
    return X
}
