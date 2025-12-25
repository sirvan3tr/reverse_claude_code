function oA1(A) {
    let Q = Symbol.asyncIterator in A ? A[Symbol.asyncIterator]() : A[Symbol.iterator]();
    return On1({
        start() {},
        async pull(B) {
            let {
                done: G,
                value: Z
            } = await Q.next();
            if (G) B.close();
            else B.enqueue(Z)
        },
        async cancel() {
            await Q.return?.()
        }
    })
}

