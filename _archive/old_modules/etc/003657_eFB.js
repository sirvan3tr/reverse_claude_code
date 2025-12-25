async function eFB(A, Q, B, G = {
    command: "rg"
}) {
    let {
        command: Z,
        args: Y = []
    } = G;
    return new Promise((J, X) => {
        J93(Z, [...Y, ...A, Q], {
            maxBuffer: 20000000,
            signal: B,
            timeout: 1e4
        }, (I, W, K) => {
            if (!I) {
                J(W.trim().split(`
`).filter(Boolean));
                return
            }
            if (I.code === 1) {
                J([]);
                return
            }
            X(Error(`ripgrep failed with exit code ${I.code}: ${K||I.message}`))
        })
    })
}
