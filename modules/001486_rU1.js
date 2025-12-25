var rU1 = U((mb7, Q1Q) => {
    var A1Q = aU1(),
        S14 = oU1();
    Q1Q.exports = x14;

    function x14(A, Q, B, G) {
        var Z = B.keyedList ? B.keyedList[B.index] : B.index;
        B.jobs[Z] = y14(Q, Z, A[Z], function(Y, J) {
            if (!(Z in B.jobs)) return;
            if (delete B.jobs[Z], Y) S14(B);
            else B.results[Z] = J;
            G(Y, B.results)
        })
    }

    function y14(A, Q, B, G) {
        var Z;
        if (A.length == 2) Z = A(B, A1Q(G));
        else Z = A(B, Q, A1Q(G));
        return Z
    }
});
