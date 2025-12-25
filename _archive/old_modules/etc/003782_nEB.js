function nEB(A, Q = {}, B) {
    if (A) return U0A.create().superRefine((G, Z) => {
        let Y = A(G);
        if (Y instanceof Promise) return Y.then((J) => {
            if (!J) {
                let X = dEB(Q, G),
                    I = X.fatal ?? B ?? !0;
                Z.addIssue({
                    code: "custom",
                    ...X,
                    fatal: I
                })
            }
        });
        if (!Y) {
            let J = dEB(Q, G),
                X = J.fatal ?? B ?? !0;
            Z.addIssue({
                code: "custom",
                ...J,
                fatal: X
            })
        }
        return
    });
    return U0A.create()
}
