function j55(A) {
    let Q;
    try {
        Q = A.uri.startsWith("file://") ? R55(A.uri) : A.uri
    } catch (G) {
        let Z = G instanceof Error ? G : Error(String(G));
        t(Z), k(`Failed to convert URI to file path: ${A.uri}. Error: ${Z.message}. Using original URI as fallback.`), Q = A.uri
    }
    let B = A.diagnostics.map((G) => ({
        message: G.message,
        severity: _55(G.severity),
        range: {
            start: {
                line: G.range.start.line,
                character: G.range.start.character
            },
            end: {
                line: G.range.end.line,
                character: G.range.end.character
            }
        },
        source: G.source,
        code: G.code !== void 0 && G.code !== null ? String(G.code) : void 0
    }));
    return [{
        uri: Q,
        diagnostics: B
    }]
}

