var o$0 = U((Bt5) => {
    function Qt5(A, Q, B) {
        Q.split && (Q = Q.split("."));
        var G = 0,
            Z = Q.length,
            Y = A,
            J, X;
        while (G < Z) {
            if (X = "" + Q[G++], X === "__proto__" || X === "constructor" || X === "prototype") break;
            Y = Y[X] = G === Z ? B : typeof(J = Y[X]) === typeof Q ? J : Q[G] * 0 !== 0 || !!~("" + Q[G]).indexOf(".") ? {} : []
        }
    }
    Bt5.dset = Qt5
});
