function Bu2(A) {
    return A.map((Q) => ({
        matcher: Q.matcher,
        hooks: Q.hooks.map((B) => B.hook).filter((B) => B.type !== "function")
    }))
}

