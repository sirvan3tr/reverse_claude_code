function $J0(A, Q, B) {
    UW(A, B, (G) => {
        if (G.status !== "running") return G;
        return G.unregisterCleanup?.(), ku(A, `
--- ERROR ---
${Q}
`), {
            ...G,
            status: "failed",
            error: Q,
            endTime: Date.now()
        }
    })
}

