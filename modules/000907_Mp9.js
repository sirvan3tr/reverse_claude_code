var Mp9 = (A) => A instanceof Op9 && typeof A.then === "function",
    q$1 = (A, Q, B) => {
        if (typeof B === "string") return A[Q].pipe(Lp9(B)), A;
        if (w$1(B)) return A[Q].pipe(B), A;
        if (!Mp9(B)) throw TypeError("The second argument must be a string, a stream or an Execa child process.");
        if (!w$1(B.stdin)) throw TypeError("The target child process's stdin must be available.");
        return A[Q].pipe(B.stdin), B
    },
    Md0 = (A) => {
        if (A.stdout !== null) A.pipeStdout = q$1.bind(void 0, A, "stdout");
        if (A.stderr !== null) A.pipeStderr = q$1.bind(void 0, A, "stderr");
        if (A.all !== void 0) A.pipeAll = q$1.bind(void 0, A, "all")
    };
