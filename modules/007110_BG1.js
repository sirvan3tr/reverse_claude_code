function BG1(A, Q, B, G, Z) {
    return pKA({
        rulesDir: Q,
        type: B,
        processedPaths: G,
        includeExternal: Z,
        conditionalRule: !0
    }).filter((J) => {
        if (!J.globs || J.globs.length === 0) return !1;
        let X = B === "Project" ? QG1(QG1(Q)) : nQ(),
            I = qI5(A) ? wI5(X, A) : A;
        return fY2.default().add(J.globs).ignores(I)
    })
}

