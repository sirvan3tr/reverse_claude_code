function Cq9(A, Q, B) {
    return Q = aP0(Q === void 0 ? A.length - 1 : Q, 0),
        function() {
            var G = arguments,
                Z = -1,
                Y = aP0(G.length - Q, 0),
                J = Array(Y);
            while (++Z < Y) J[Z] = G[Q + Z];
            Z = -1;
            var X = Array(Q + 1);
            while (++Z < Q) X[Z] = G[Z];
            return X[Q] = B(J), iP0(A, this, X)
        }
}
