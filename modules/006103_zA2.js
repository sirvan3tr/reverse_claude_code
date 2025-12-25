var zA2 = O(() => {
    M30();
    l30 = class l30 extends TransformStream {
        constructor({
            onError: A,
            onRetry: Q,
            onComment: B
        } = {}) {
            let G;
            super({
                start(Z) {
                    G = V81({
                        onEvent: (Y) => {
                            Z.enqueue(Y)
                        },
                        onError(Y) {
                            A === "terminate" ? Z.error(Y) : typeof A == "function" && A(Y)
                        },
                        onRetry: Q,
                        onComment: B
                    })
                },
                transform(Z) {
                    G.feed(Z)
                }
            })
        }
    }
});
