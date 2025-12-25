function V82(A, Q, B, G, Z = !0) {
    let Y = jA(),
        J = [],
        X = H3(A, ".claude-plugin", "plugin.json"),
        I = u51(X, G, Q),
        W = {
            name: I.name,
            manifest: I,
            path: A,
            source: Q,
            repository: Q,
            enabled: B
        },
        K = H3(A, "commands");
    if (!I.commands && Y.existsSync(K)) W.commandsPath = K;
    if (I.commands) {
        let $ = Object.values(I.commands)[0];
        if (typeof I.commands === "object" && !Array.isArray(I.commands) && $ && typeof $ === "object" && (("source" in $) || ("content" in $))) {
            let L = {},
                N = [];
            for (let [M, R] of Object.entries(I.commands)) {
                if (!R || typeof R !== "object") continue;
                if (R.source) {
                    let j = H3(A, R.source);
                    if (Y.existsSync(j)) N.push(j), L[M] = R;
                    else k(`Command ${M} path ${R.source} specified in manifest but not found at ${j} for ${I.name}`, {
                        level: "warn"
                    }), t(Error(`Plugin component file not found: ${j} for ${I.name}`)), J.push({
                        type: "path-not-found",
                        source: Q,
                        plugin: I.name,
                        path: j,
                        component: "commands"
                    })
                } else if (R.content) L[M] = R
            }
            if (N.length > 0) W.commandsPaths = N;
            if (Object.keys(L).length > 0) W.commandsMetadata = L
        } else {
            let L = Array.isArray(I.commands) ? I.commands : [I.commands],
                N = [];
            for (let M of L) {
                if (typeof M !== "string") {
                    k(`Unexpected command format in manifest for ${I.name}`, {
                        level: "error"
                    });
                    continue
                }
                let R = H3(A, M);
                if (Y.existsSync(R)) N.push(R);
                else k(`Command path ${M} specified in manifest but not found at ${R} for ${I.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${R} for ${I.name}`)), J.push({
                    type: "path-not-found",
                    source: Q,
                    plugin: I.name,
                    path: R,
                    component: "commands"
                })
            }
            if (N.length > 0) W.commandsPaths = N
        }
    }
    let V = H3(A, "agents");
    if (!I.agents && Y.existsSync(V)) W.agentsPath = V;
    if (I.agents) {
        let $ = Array.isArray(I.agents) ? I.agents : [I.agents],
            L = [];
        for (let N of $) {
            let M = H3(A, N);
            if (Y.existsSync(M)) L.push(M);
            else k(`Agent path ${N} specified in manifest but not found at ${M} for ${I.name}`, {
                level: "warn"
            }), t(Error(`Plugin component file not found: ${M} for ${I.name}`)), J.push({
                type: "path-not-found",
                source: Q,
                plugin: I.name,
                path: M,
                component: "agents"
            })
        }
        if (L.length > 0) W.agentsPaths = L
    }
    let H = H3(A, "skills");
    if (!I.skills && Y.existsSync(H)) W.skillsPath = H;
    if (I.skills) {
        let $ = Array.isArray(I.skills) ? I.skills : [I.skills],
            L = [];
        for (let N of $) {
            let M = H3(A, N);
            if (Y.existsSync(M)) L.push(M);
            else k(`Skill path ${N} specified in manifest but not found at ${M} for ${I.name}`, {
                level: "warn"
            }), t(Error(`Plugin component file not found: ${M} for ${I.name}`)), J.push({
                type: "path-not-found",
                source: Q,
                plugin: I.name,
                path: M,
                component: "skills"
            })
        }
        if (L.length > 0) W.skillsPaths = L
    }
    let D = H3(A, "output-styles");
    if (!I.outputStyles && Y.existsSync(D)) W.outputStylesPath = D;
    if (I.outputStyles) {
        let $ = Array.isArray(I.outputStyles) ? I.outputStyles : [I.outputStyles],
            L = [];
        for (let N of $) {
            let M = H3(A, N);
            if (Y.existsSync(M)) L.push(M);
            else k(`Output style path ${N} specified in manifest but not found at ${M} for ${I.name}`, {
                level: "warn"
            }), t(Error(`Plugin component file not found: ${M} for ${I.name}`)), J.push({
                type: "path-not-found",
                source: Q,
                plugin: I.name,
                path: M,
                component: "output-styles"
            })
        }
        if (L.length > 0) W.outputStylesPaths = L
    }
    let F, E = new Set,
        z = H3(A, "hooks", "hooks.json");
    if (Y.existsSync(z)) try {
        F = X82(z, I.name);
        try {
            E.add(Y.realpathSync(z))
        } catch {
            E.add(z)
        }
        k(`Loaded hooks from standard location for plugin ${I.name}: ${z}`)
    } catch ($) {
        let L = $ instanceof Error ? $.message : String($);
        k(`Failed to load hooks for ${I.name}: ${L}`, {
            level: "error"
        }), t($ instanceof Error ? $ : Error(L)), J.push({
            type: "hook-load-failed",
            source: Q,
            plugin: I.name,
            hookPath: z,
            reason: L
        })
    }
    if (I.hooks) {
        let $ = Array.isArray(I.hooks) ? I.hooks : [I.hooks];
        for (let L of $)
            if (typeof L === "string") {
                let N = H3(A, L);
                if (!Y.existsSync(N)) {
                    k(`Hooks file ${L} specified in manifest but not found at ${N} for ${I.name}`, {
                        level: "error"
                    }), t(Error(`Plugin component file not found: ${N} for ${I.name}`)), J.push({
                        type: "path-not-found",
                        source: Q,
                        plugin: I.name,
                        path: N,
                        component: "hooks"
                    });
                    continue
                }
                let M;
                try {
                    M = Y.realpathSync(N)
                } catch {
                    M = N
                }
                if (E.has(M)) {
                    if (k(`Skipping duplicate hooks file for plugin ${I.name}: ${L} (resolves to already-loaded file: ${M})`), Z) {
                        let R = `Duplicate hooks file detected: ${L} resolves to already-loaded file ${M}. The standard hooks/hooks.json is loaded automatically, so manifest.hooks should only reference additional hook files.`;
                        t(Error(R)), J.push({
                            type: "hook-load-failed",
                            source: Q,
                            plugin: I.name,
                            hookPath: N,
                            reason: R
                        })
                    }
                    continue
                }
                try {
                    let R = X82(N, I.name);
                    try {
                        F = I82(F, R), E.add(M), k(`Loaded and merged hooks from manifest for plugin ${I.name}: ${L}`)
                    } catch (j) {
                        let P = j instanceof Error ? j.message : String(j);
                        k(`Failed to merge hooks from ${L} for ${I.name}: ${P}`, {
                            level: "error"
                        }), t(j instanceof Error ? j : Error(P)), J.push({
                            type: "hook-load-failed",
                            source: Q,
                            plugin: I.name,
                            hookPath: N,
                            reason: `Failed to merge: ${P}`
                        })
                    }
                } catch (R) {
                    let j = R instanceof Error ? R.message : String(R);
                    k(`Failed to load hooks from ${L} for ${I.name}: ${j}`, {
                        level: "error"
                    }), t(R instanceof Error ? R : Error(j)), J.push({
                        type: "hook-load-failed",
                        source: Q,
                        plugin: I.name,
                        hookPath: N,
                        reason: j
                    })
                }
            } else if (typeof L === "object") F = I82(F, L)
    }
    if (F) W.hooksConfig = F;
    return {
        plugin: W,
        errors: J
    }
}

