async function ga(A, Q) {
    let B = await t3(),
        G = B[A];
    if (!G) throw Error(`Marketplace '${A}' not found. Available marketplaces: ${Object.keys(B).join(", ")}`);
    W$.cache?.delete?.(A);
    try {
        let {
            installLocation: Z,
            source: Y
        } = G;
        if (Y.source === "github" || Y.source === "git") await _WA(Y.source === "github" ? `git@github.com:${Y.repo}.git` : Y.url, Z, Y.ref, Q);
        else if (Y.source === "url") await JQ2(Y.url, Z, Y.headers, Q);
        else if (Y.source === "file" || Y.source === "directory") jR(Q, "Validating local marketplace"), a50(Z);
        else throw Error("Unsupported marketplace source type for refresh");
        B[A].lastUpdated = new Date().toISOString(), await jWA(B), k(`Successfully refreshed marketplace: ${A}`)
    } catch (Z) {
        let Y = Z instanceof Error ? Z.message : String(Z);
        throw k(`Failed to refresh marketplace ${A}: ${Y}`, {
            level: "error"
        }), Error(`Failed to refresh marketplace '${A}': ${Y}`)
    }
}
