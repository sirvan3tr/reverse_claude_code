function g0Q(A, Q, B) {
    if (!A) return Q;
    return A.concat(Q).map(function(Z, Y) {
        return Z = u0Q(Z), !B && Y ? "[" + Z + "]" : Z
    }).join(B ? "." : "")
}

