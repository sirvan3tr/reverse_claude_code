function pKA({
    rulesDir: A,
    type: Q,
    processedPaths: B,
    includeExternal: G,
    conditionalRule: Z,
    visitedDirs: Y = new Set
}) {
    if (Y.has(A)) return [];
    try {
        let J = jA();
        if (!J.existsSync(A) || !J.statSync(A).isDirectory()) return [];
        let {
            resolvedPath: X,
            isSymlink: I
        } = eX(J, A);
        if (Y.add(A), I) Y.add(X);
        let W = [],
            K = J.readdirSync(X);
        for (let V of K) {
            let H = fk(A, V.name),
                {
                    resolvedPath: D,
                    isSymlink: F
                } = eX(J, H),
                E = F ? J.statSync(D) : null,
                z = E ? E.isDirectory() : V.isDirectory(),
                $ = E ? E.isFile() : V.isFile();
            if (z) W.push(...pKA({
                rulesDir: D,
                type: Q,
                processedPaths: B,
                includeExternal: G,
                conditionalRule: Z,
                visitedDirs: Y
            }));
            else if ($ && V.name.endsWith(".md")) {
                let L = bk(D, Q, B, G);
                W.push(...L.filter((N) => Z ? N.globs : !N.globs))
            }
        }
        return W
    } catch (J) {
        if (J instanceof Error && J.message.includes("EACCES")) n("tengu_claude_rules_md_permission_error", {
            is_access_error: 1,
            has_home_dir: A.includes(vQ()) ? 1 : 0
        });
        return []
    }
}

