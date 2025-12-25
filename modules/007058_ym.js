function ym(A, Q = kX5) {
    return new hO({
        max: A,
        maxSize: Q,
        sizeCalculation: (B) => Math.max(1, Buffer.byteLength(B.content))
    })
}

