function K15(A, Q) {
    if (Q) {
        var B = "";
        for (var G = 0; G < A.length; G += 16384) B += String.fromCharCode.apply(null, A.subarray(G, G + 16384));
        return B
    } else if (X70) return X70.decode(A);
    else {
        var Z = W15(A),
            Y = Z.s,
            B = Z.r;
        if (B.length) H$(8);
        return Y
    }
}

