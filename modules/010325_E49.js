function E49(A, Q) {
    if (!A || A.length === 0) return "No references found. This may occur if the symbol has no usages, or if the LSP server has not fully indexed the workspace.";
    let B = A.filter((J) => !J || !J.uri);
    if (B.length > 0) k(`formatFindReferencesResult: Filtering out ${B.length} invalid location(s) - this should have been caught earlier`, {
        level: "warn"
    });
    let G = A.filter((J) => J && J.uri);
    if (G.length === 0) return "No references found. This may occur if the symbol has no usages, or if the LSP server has not fully indexed the workspace.";
    if (G.length === 1) return `Found 1 reference:
  ${gV1(G[0],Q)}`;
    let Z = F49(G, Q),
        Y = [`Found ${G.length} references across ${Z.size} files:`];
    for (let [J, X] of Z) {
        Y.push(`
${J}:`);
        for (let I of X) {
            let W = I.range.start.line + 1,
                K = I.range.start.character + 1;
            Y.push(`  Line ${W}:${K}`)
        }
    }
    return Y.join(`
`)
}

