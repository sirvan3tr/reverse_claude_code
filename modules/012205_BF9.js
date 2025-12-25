var BF9 = O(() => {
    bA();
    bA();
    NS();
    Q0();
    N0();
    DB();
    j2();
    n5();
    w8 = l(JA(), 1);
    QF9 = {
        type: "local-jsx",
        name: "install",
        description: "Install Claude Code native build",
        argumentHint: "[options]",
        async call(A, Q, B) {
            let G = B.includes("--force"),
                Y = B.filter((X) => !X.startsWith("--"))[0],
                {
                    unmount: J
                } = await c3(w8.default.createElement(PK7, {
                    onDone: (X, I) => {
                        J(), A(X, I)
                    },
                    force: G,
                    target: Y
                }))
        }
    }
});

