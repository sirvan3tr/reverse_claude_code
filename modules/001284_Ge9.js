function Ge9(A, Q) {
    return function(B, G) {
        if (B == null) return B;
        if (!wx(B)) return A(B, G);
        var Z = B.length,
            Y = Q ? Z : -1,
            J = Object(B);
        while (Q ? Y-- : ++Y < Z)
            if (G(J[Y], Y, J) === !1) break;
        return B
    }
}
