var HmB = O(() => {
    VmB = {
        execFile(A, Q, B) {
            return new Promise((G, Z) => {
                KmB.execFile(A, Q, B, (Y, J, X) => {
                    if (Buffer.isBuffer(J)) J = J.toString("utf8");
                    if (Buffer.isBuffer(X)) X = X.toString("utf8");
                    if (X || Y) Z(X ? Error(X) : Y);
                    else G(J)
                })
            })
        }
    }
});

