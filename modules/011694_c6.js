function c6(A = 0, Q = "other", B) {
    process.exitCode = A, j8(A, Q, B).catch((G) => {
        k(`Graceful shutdown failed: ${G}`, {
            level: "error"
        }), process.exit(A)
    })
}
