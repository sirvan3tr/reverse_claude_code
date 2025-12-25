function ud(A) {
    let B = TR().plugins[A];
    if (!B || B.length === 0) return {
        scope: "user"
    };
    let G = nQ(),
        Z = B.find((X) => X.scope === "local" && X.projectPath === G);
    if (Z) return {
        scope: Z.scope,
        projectPath: Z.projectPath
    };
    let Y = B.find((X) => X.scope === "project" && X.projectPath === G);
    if (Y) return {
        scope: Y.scope,
        projectPath: Y.projectPath
    };
    let J = B.find((X) => X.scope === "user");
    if (J) return {
        scope: J.scope
    };
    return {
        scope: B[0].scope,
        projectPath: B[0].projectPath
    }
}

