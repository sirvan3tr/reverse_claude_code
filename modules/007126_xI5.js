function xI5(A, Q, B) {
    if (A.length === Q.length && A.every((X, I) => {
            let W = Q[I];
            return W !== void 0 && X.old_string === W.old_string && X.new_string === W.new_string && X.replace_all === W.replace_all
        })) return !0;
    let G = null,
        Z = null,
        Y = null,
        J = null;
    try {
        G = VSA({
            filePath: "temp",
            fileContents: B,
            edits: A
        })
    } catch (X) {
        Z = X instanceof Error ? X.message : String(X)
    }
    try {
        Y = VSA({
            filePath: "temp",
            fileContents: B,
            edits: Q
        })
    } catch (X) {
        J = X instanceof Error ? X.message : String(X)
    }
    if (Z !== null && J !== null) return Z === J;
    if (Z !== null || J !== null) return !1;
    return G.updatedFile === Y.updatedFile
}

