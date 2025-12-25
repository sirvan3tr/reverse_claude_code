function M55(A) {
    let Q = new Map,
        B = [];
    for (let G of A) {
        if (!Q.has(G.uri)) Q.set(G.uri, new Set), B.push({
            uri: G.uri,
            diagnostics: []
        });
        let Z = Q.get(G.uri),
            Y = B.find((X) => X.uri === G.uri),
            J = FKA.get(G.uri) || new Set;
        for (let X of G.diagnostics) try {
            let I = m52(X);
            if (Z.has(I) || J.has(I)) continue;
            Z.add(I), Y.diagnostics.push(X)
        } catch (I) {
            let W = I instanceof Error ? I : Error(String(I)),
                K = X.message?.substring(0, 100) || "<no message>";
            t(Error(`Failed to deduplicate diagnostic in ${G.uri}: ${W.message}. Diagnostic message: ${K}`)), Y.diagnostics.push(X)
        }
    }
    return B.filter((G) => G.diagnostics.length > 0)
}

