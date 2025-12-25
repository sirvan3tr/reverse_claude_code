function G70(A, Q, B = "user", G) {
    let Z = TR(),
        Y = {
            scope: B,
            installPath: Q.installPath,
            version: Q.version,
            installedAt: Q.installedAt,
            lastUpdated: Q.lastUpdated,
            gitCommitSha: Q.gitCommitSha,
            isLocal: Q.isLocal,
            ...G && {
                projectPath: G
            }
        },
        J = Z.plugins[A] || [],
        X = J.findIndex((W) => W.scope === B && W.projectPath === G),
        I = X >= 0;
    if (I) J[X] = Y;
    else J.push(Y);
    Z.plugins[A] = J, Q70(Z), k(`${I?"Updated":"Added"} installed plugin: ${A} (scope: ${B})`)
}
