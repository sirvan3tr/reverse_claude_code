var dd0, pd0 = (A) => {
        if (A !== void 0) throw TypeError("The `input` and `inputFile` options cannot be both set.")
    },
    np9 = ({
        input: A,
        inputFile: Q
    }) => {
        if (typeof Q !== "string") return A;
        return pd0(A), lp9(Q)
    },
    cd0 = (A) => {
        let Q = np9(A);
        if (BuA(Q)) throw TypeError("The `input` option cannot be a stream in sync mode");
        return Q
    },
    ap9 = ({
        input: A,
        inputFile: Q
    }) => {
        if (typeof Q !== "string") return A;
        return pd0(A), cp9(Q)
    },
    ld0 = (A, Q) => {
        let B = ap9(Q);
        if (B === void 0) return;
        if (BuA(B)) B.pipe(A.stdin);
        else A.stdin.end(B)
    },
    id0 = (A, {
        all: Q
    }) => {
        if (!Q || !A.stdout && !A.stderr) return;
        let B = dd0.default();
        if (A.stdout) B.add(A.stdout);
        if (A.stderr) B.add(A.stderr);
        return B
    },
    T$1 = async (A, Q) => {
        if (!A || Q === void 0) return;
        await ip9(0), A.destroy();
        try {
            return await Q
        } catch (B) {
            return B.bufferedData
        }
    }, P$1 = (A, {
        encoding: Q,
        buffer: B,
        maxBuffer: G
    }) => {
        if (!A || !B) return;
        if (Q === "utf8" || Q === "utf-8") return j$1(A, {
            maxBuffer: G
        });
        if (Q === null || Q === "buffer") return YuA(A, {
            maxBuffer: G
        });
        return op9(A, G, Q)
    }, op9 = async (A, Q, B) => {
        return (await YuA(A, {
            maxBuffer: Q
        })).toString(B)
    }, nd0 = async ({
        stdout: A,
        stderr: Q,
        all: B
    }, {
        encoding: G,
        buffer: Z,
        maxBuffer: Y
    }, J) => {
        let X = P$1(A, {
                encoding: G,
                buffer: Z,
                maxBuffer: Y
            }),
            I = P$1(Q, {
                encoding: G,
                buffer: Z,
                maxBuffer: Y
            }),
            W = P$1(B, {
                encoding: G,
                buffer: Z,
                maxBuffer: Y * 2
            });
        try {
            return await Promise.all([J, X, I, W])
        } catch (K) {
            return Promise.all([{
                error: K,
                signal: K.signal,
                timedOut: K.timedOut
            }, T$1(A, X), T$1(Q, I), T$1(B, W)])
        }
    };
