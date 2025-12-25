var cK2 = U((OEZ, pK2) => {
    pK2.exports = MH5;

    function MH5(A, Q, B) {
        var G = B || 8192,
            Z = G >>> 1,
            Y = null,
            J = G;
        return function(I) {
            if (I < 1 || I > Z) return A(I);
            if (J + I > G) Y = A(G), J = 0;
            var W = Q.call(Y, J, J += I);
            if (J & 7) J = (J | 7) + 1;
            return W
        }
    }
});
