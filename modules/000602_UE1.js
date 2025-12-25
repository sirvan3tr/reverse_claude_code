function UE1(A) {
    let Q = IS0.get(A);
    if (!Q) {
        let B = Tq9(A);
        Q = xq9({
            writeFn: (G) => {
                try {
                    jA().appendFileSync(A, G)
                } catch {
                    jA().mkdirSync(B), jA().appendFileSync(A, G)
                }
            },
            flushIntervalMs: 1000,
            maxBufferSize: 50
        }), IS0.set(A, Q), B3(async () => Q?.dispose())
    }
    return Q
}

