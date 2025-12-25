function Vs9(A, Q, B) {
    var G = -1,
        Z = A.length;
    if (Q < 0) Q = -Q > Z ? 0 : Z + Q;
    if (B = B > Z ? Z : B, B < 0) B += Z;
    Z = Q > B ? 0 : B - Q >>> 0, Q >>>= 0;
    var Y = Array(Z);
    while (++G < Z) Y[G] = A[G + Q];
    return Y
}
