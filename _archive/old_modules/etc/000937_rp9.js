var rp9, sp9, S$1 = (A, Q) => {
        for (let [B, G] of sp9) {
            let Z = typeof Q === "function" ? (...Y) => Reflect.apply(G.value, Q(), Y) : G.value.bind(Q);
            Reflect.defineProperty(A, B, {
                ...G,
                value: Z
            })
        }
    },
    od0 = (A) => new Promise((Q, B) => {
        if (A.on("exit", (G, Z) => {
                Q({
                    exitCode: G,
                    signal: Z
                })
            }), A.on("error", (G) => {
                B(G)
            }), A.stdin) A.stdin.on("error", (G) => {
            B(G)
        })
    });
