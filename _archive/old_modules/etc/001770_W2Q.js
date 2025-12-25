var W2Q = U((N24, Oq1) => {
    var I2Q = Symbol();

    function w24(A, Q, B) {
        let G = Q[I2Q];
        if (G) return Q.stat(A, (Y, J) => {
            if (Y) return B(Y);
            B(null, J.mtime, G)
        });
        let Z = new Date(Math.ceil(Date.now() / 1000) * 1000 + 5);
        Q.utimes(A, Z, Z, (Y) => {
            if (Y) return B(Y);
            Q.stat(A, (J, X) => {
                if (J) return B(J);
                let I = X.mtime.getTime() % 1000 === 0 ? "s" : "ms";
                Object.defineProperty(Q, I2Q, {
                    value: I
                }), B(null, X.mtime, I)
            })
        })
    }

    function q24(A) {
        let Q = Date.now();
        if (A === "s") Q = Math.ceil(Q / 1000) * 1000;
        return new Date(Q)
    }
    N24.probe = w24;
    N24.getMtime = q24
});
