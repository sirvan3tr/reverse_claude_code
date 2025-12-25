async function t30(A, Q, B = 500) {
    try {
        return new Promise((G) => {
            let Z = Qs3({
                host: A,
                port: Q,
                timeout: B
            });
            Z.on("connect", () => {
                Z.destroy(), G(!0)
            }), Z.on("error", () => {
                G(!1)
            }), Z.on("timeout", () => {
                Z.destroy(), G(!1)
            })
        })
    } catch (G) {
        return !1
    }
}

