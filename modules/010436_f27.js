function f27({
    processPwd: A,
    originalCwd: Q
}) {
    let {
        resolvedPath: B,
        isSymlink: G
    } = eX(jA(), A);
    return G ? B === k27(Q) : !1
}

