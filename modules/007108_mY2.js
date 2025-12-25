function mY2(A, Q, B) {
    let G = [];
    if (UV("projectSettings")) {
        let J = fk(A, "CLAUDE.md");
        G.push(...bk(J, "Project", B, !1));
        let X = fk(A, ".claude", "CLAUDE.md");
        G.push(...bk(X, "Project", B, !1))
    }
    if (UV("localSettings")) {
        let J = fk(A, "CLAUDE.local.md");
        G.push(...bk(J, "Local", B, !1))
    }
    let Z = fk(A, ".claude", "rules"),
        Y = new Set(B);
    G.push(...pKA({
        rulesDir: Z,
        type: "Project",
        processedPaths: Y,
        includeExternal: !1,
        conditionalRule: !1
    })), G.push(...BG1(Q, Z, "Project", B, !1));
    for (let J of Y) B.add(J);
    return G
}

