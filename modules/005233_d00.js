async function* d00(A, Q) {
    if (!u00()) return yield* Q();
    let B = [],
        G = await m00(A, async () => {
            for await (let Z of Q()) B.push(Z);
            return B
        });
    if (G.length > 0) {
        yield* G;
        return
    }
    yield* B
}
