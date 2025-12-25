function D27(A, Q, B) {
    switch (A) {
        case "goToDefinition": {
            let Z = (Array.isArray(Q) ? Q : Q ? [Q] : []).map(y49),
                Y = Z.filter((X) => !X || !X.uri);
            if (Y.length > 0) t(Error(`LSP server returned ${Y.length} location(s) with undefined URI for goToDefinition on ${B}. This indicates malformed data from the LSP server.`));
            let J = Z.filter((X) => X && X.uri);
            return {
                formatted: yq0(Q, B),
                resultCount: J.length,
                fileCount: uV1(J)
            }
        }
        case "findReferences": {
            let G = Q || [],
                Z = G.filter((J) => !J || !J.uri);
            if (Z.length > 0) t(Error(`LSP server returned ${Z.length} location(s) with undefined URI for findReferences on ${B}. This indicates malformed data from the LSP server.`));
            let Y = G.filter((J) => J && J.uri);
            return {
                formatted: E49(Q, B),
                resultCount: Y.length,
                fileCount: uV1(Y)
            }
        }
        case "hover":
            return {
                formatted: z49(Q, B), resultCount: Q ? 1 : 0, fileCount: Q ? 1 : 0
            };
        case "documentSymbol": {
            let G = Q || [],
                Y = G.length > 0 && G[0] && "range" in G[0] ? v49(G) : G.length;
            return {
                formatted: $49(Q, B),
                resultCount: Y,
                fileCount: G.length > 0 ? 1 : 0
            }
        }
        case "workspaceSymbol": {
            let G = Q || [],
                Z = G.filter((X) => !X || !X.location || !X.location.uri);
            if (Z.length > 0) t(Error(`LSP server returned ${Z.length} symbol(s) with undefined location URI for workspaceSymbol on ${B}. This indicates malformed data from the LSP server.`));
            let Y = G.filter((X) => X && X.location && X.location.uri),
                J = Y.map((X) => X.location);
            return {
                formatted: vq0(Q, B),
                resultCount: Y.length,
                fileCount: uV1(J)
            }
        }
        case "goToImplementation": {
            let Z = (Array.isArray(Q) ? Q : Q ? [Q] : []).map(y49),
                Y = Z.filter((X) => !X || !X.uri);
            if (Y.length > 0) t(Error(`LSP server returned ${Y.length} location(s) with undefined URI for goToImplementation on ${B}. This indicates malformed data from the LSP server.`));
            let J = Z.filter((X) => X && X.uri);
            return {
                formatted: yq0(Q, B),
                resultCount: J.length,
                fileCount: uV1(J)
            }
        }
        case "prepareCallHierarchy": {
            let G = Q || [];
            return {
                formatted: U49(Q, B),
                resultCount: G.length,
                fileCount: G.length > 0 ? F27(G) : 0
            }
        }
        case "incomingCalls": {
            let G = Q || [];
            return {
                formatted: w49(Q, B),
                resultCount: G.length,
                fileCount: G.length > 0 ? E27(G) : 0
            }
        }
        case "outgoingCalls": {
            let G = Q || [];
            return {
                formatted: q49(Q, B),
                resultCount: G.length,
                fileCount: G.length > 0 ? z27(G) : 0
            }
        }
    }
}

