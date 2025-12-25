function iY7(A, Q) {
    return n("tengu_api_cache_breakpoints", {
        totalMessageCount: A.length,
        cachingEnabled: Q
    }), A.map((B, G) => {
        return B.type === "user" ? pY7(B, G > A.length - 3, Q) : cY7(B, G > A.length - 3, Q)
    })
}

