function b51(A) {
    try {
        return P65(A, {
            withFileTypes: !0
        }).filter((Q) => Q.isDirectory()).map((Q) => Q.name)
    } catch {
        return []
    }
}
