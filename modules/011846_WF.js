function WF(A) {
    let Q = jA(),
        {
            resolvedPath: B,
            isSymlink: G
        } = eX(Q, A);
    if (G) k(`Reading through symlink: ${A} -> ${B}`);
    let Z = wE(B);
    return Q.readFileSync(B, {
        encoding: Z
    }).replaceAll(`\r
`, `
`)
}

