var eU1 = U((lb7, KmA) => {
    var J1Q = rU1(),
        d14 = sU1(),
        p14 = tU1();
    KmA.exports = c14;
    KmA.exports.ascending = X1Q;
    KmA.exports.descending = l14;

    function c14(A, Q, B, G) {
        var Z = d14(A, B);
        return J1Q(A, Q, Z, function Y(J, X) {
            if (J) {
                G(J, X);
                return
            }
            if (Z.index++, Z.index < (Z.keyedList || A).length) {
                J1Q(A, Q, Z, Y);
                return
            }
            G(null, Z.results)
        }), p14.bind(Z, G)
    }

    function X1Q(A, Q) {
        return A < Q ? -1 : A > Q ? 1 : 0
    }

    function l14(A, Q) {
        return -1 * X1Q(A, Q)
    }
});
