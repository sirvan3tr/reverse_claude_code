function V$9(A, Q, B, G, Z, Y, J) {
    switch (B) {
        case K$9:
            if (A.byteLength != Q.byteLength || A.byteOffset != Q.byteOffset) return !1;
            A = A.buffer, Q = Q.buffer;
        case W$9:
            if (A.byteLength != Q.byteLength || !Y(new J8A(A), new J8A(Q))) return !1;
            return !0;
        case A$9:
        case Q$9:
        case Z$9:
            return Fx(+A, +Q);
        case B$9:
            return A.name == Q.name && A.message == Q.message;
        case Y$9:
        case X$9:
            return A == Q + "";
        case G$9:
            var X = Qj0;
        case J$9:
            var I = G & tC9;
            if (X || (X = X8A), A.size != Q.size && !I) return !1;
            var W = J.get(A);
            if (W) return W == Q;
            G |= eC9, J.set(A, Q);
            var K = efA(X(A), X(Q), G, Z, Y, J);
            return J.delete(A), K;
        case I$9:
            if (_F1) return _F1.call(A) == _F1.call(Q)
    }
    return !1
}
