function vq0(A, Q) {
    if (!A || A.length === 0) return "No symbols found in workspace. This may occur if the workspace is empty, or if the LSP server has not finished indexing the project.";
    let B = A.filter((J) => !J || !J.location || !J.location.uri);
    if (B.length > 0) k(`formatWorkspaceSymbolResult: Filtering out ${B.length} invalid symbol(s) - this should have been caught earlier`, {
        level: "warn"
    });
    let G = A.filter((J) => J && J.location && J.location.uri);
    if (G.length === 0) return "No symbols found in workspace. This may occur if the workspace is empty, or if the LSP server has not finished indexing the project.";
    let Z = [`Found ${G.length} symbol${G.length===1?"":"s"} in workspace:`],
        Y = F49(G, Q);
    for (let [J, X] of Y) {
        Z.push(`
${J}:`);
        for (let I of X) {
            let W = cDA(I.kind),
                K = I.location.range.start.line + 1,
                V = `  ${I.name} (${W}) - Line ${K}`;
            if (I.containerName) V += ` in ${I.containerName}`;
            Z.push(V)
        }
    }
    return Z.join(`
`)
}

