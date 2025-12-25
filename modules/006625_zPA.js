async function zPA(A, Q, B, G, Z, Y) {
    let J = jA(),
        X = b62(Q);
    J.mkdirSync(X), k(`Loading MCPB from source: ${A}`);
    let I = await h62(X, A);
    if (I && !await H65(A, Q)) {
        k(`Using cached MCPB from ${I.extractedPath} (hash: ${I.contentHash})`);
        let L = Wo(I.extractedPath, "manifest.json");
        if (!J.existsSync(L)) {
            let P = Error(`Cached manifest not found: ${L}`);
            throw t(P), P
        }
        let N = J.readFileSync(L, {
                encoding: "utf-8"
            }),
            M = new TextEncoder().encode(N),
            R = P51(M);
        if (R.user_config && Object.keys(R.user_config).length > 0) {
            let P = R.name,
                b = P62(B, P),
                S = Z || b || {},
                u = x62(S, R.user_config);
            if (Y || !u.valid) return {
                status: "needs-config",
                manifest: R,
                extractedPath: I.extractedPath,
                contentHash: I.contentHash,
                configSchema: R.user_config,
                existingConfig: b || {},
                validationErrors: u.valid ? [] : u.errors
            };
            if (Z) S62(B, P, Z);
            let g = await AKA({
                manifest: R,
                extensionPath: I.extractedPath,
                systemDirs: Io(),
                userConfig: S,
                pathSeparator: "/"
            });
            if (!g) {
                let s = Error(`Failed to generate MCP server configuration from manifest "${R.name}"`);
                throw t(s), s
            }
            return {
                manifest: R,
                mcpConfig: g,
                extractedPath: I.extractedPath,
                contentHash: I.contentHash
            }
        }
        let j = await y62(R, I.extractedPath);
        return {
            manifest: R,
            mcpConfig: j,
            extractedPath: I.extractedPath,
            contentHash: I.contentHash
        }
    }
    let W, K;
    if (k62(A)) {
        let L = iG0("md5").update(A).digest("hex").substring(0, 8);
        K = Wo(X, `${L}.mcpb`), W = await K65(A, K, G)
    } else {
        let L = Wo(Q, A);
        if (!J.existsSync(L)) {
            let N = Error(`MCPB file not found: ${L}`);
            throw t(N), N
        }
        if (G) G(`Loading ${A}...`);
        W = J.readFileBytesSync(L), K = L
    }
    let V = W65(W);
    if (k(`MCPB content hash: ${V}`), G) G("Extracting MCPB archive...");
    let H = await pG0(K),
        D = H["manifest.json"];
    if (!D) {
        let L = Error("No manifest.json found in MCPB file");
        throw t(L), L
    }
    let F = P51(D);
    if (k(`MCPB manifest: ${F.name} v${F.version} by ${F.author.name}`), !F.server) {
        let L = Error(`MCPB manifest for "${F.name}" does not define a server configuration`);
        throw t(L), L
    }
    let E = Wo(X, V);
    if (await V65(H, E, G), F.user_config && Object.keys(F.user_config).length > 0) {
        let L = F.name,
            N = P62(B, L),
            M = Z || N || {},
            R = x62(M, F.user_config);
        if (!R.valid) {
            let b = {
                source: A,
                contentHash: V,
                extractedPath: E,
                cachedAt: new Date().toISOString(),
                lastChecked: new Date().toISOString()
            };
            return await lG0(X, A, b), {
                status: "needs-config",
                manifest: F,
                extractedPath: E,
                contentHash: V,
                configSchema: F.user_config,
                existingConfig: N || {},
                validationErrors: R.errors
            }
        }
        if (Z) S62(B, L, Z);
        if (G) G("Generating MCP server configuration...");
        let j = await AKA({
            manifest: F,
            extensionPath: E,
            systemDirs: Io(),
            userConfig: M,
            pathSeparator: "/"
        });
        if (!j) {
            let b = Error(`Failed to generate MCP server configuration from manifest "${F.name}"`);
            throw t(b), b
        }
        let P = {
            source: A,
            contentHash: V,
            extractedPath: E,
            cachedAt: new Date().toISOString(),
            lastChecked: new Date().toISOString()
        };
        return await lG0(X, A, P), {
            manifest: F,
            mcpConfig: j,
            extractedPath: E,
            contentHash: V
        }
    }
    if (G) G("Generating MCP server configuration...");
    let z = await y62(F, E),
        $ = {
            source: A,
            contentHash: V,
            extractedPath: E,
            cachedAt: new Date().toISOString(),
            lastChecked: new Date().toISOString()
        };
    return await lG0(X, A, $), k(`Successfully loaded MCPB: ${F.name} (extracted to ${E})`), {
        manifest: F,
        mcpConfig: z,
        extractedPath: E,
        contentHash: V
    }
}
