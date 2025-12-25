var id9 = ({
        cwd: A = sgA.cwd(),
        path: Q = sgA.env[rgA()],
        preferLocal: B = !0,
        execPath: G = sgA.execPath,
        addExecPath: Z = !0
    } = {}) => {
        let Y = A instanceof URL ? tm0(A) : A,
            J = tEA.resolve(Y),
            X = [];
        if (B) nd9(X, J);
        if (Z) ad9(X, G, J);
        return [...X, Q].join(tEA.delimiter)
    },
    nd9 = (A, Q) => {
        let B;
        while (B !== Q) A.push(tEA.join(Q, "node_modules/.bin")), B = Q, Q = tEA.resolve(Q, "..")
    },
    ad9 = (A, Q, B) => {
        let G = Q instanceof URL ? tm0(Q) : Q;
        A.push(tEA.resolve(B, G, ".."))
    },
    em0 = ({
        env: A = sgA.env,
        ...Q
    } = {}) => {
        A = {
            ...A
        };
        let B = rgA({
            env: A
        });
        return Q.path = A[B], A[B] = id9(Q), A
    };
