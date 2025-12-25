async function e65(A, Q, B, G, Z) {
    k(`Loading plugin ${A.name} from source: ${JSON.stringify(A.source)}`);
    let Y = jA(),
        J = [],
        X;
    if (typeof A.source === "string") {
        let H = Y.statSync(Q).isDirectory() ? Q : H3(Q, ".."),
            D = H3(H, A.source);
        if (!Y.existsSync(D)) {
            let F = Error(`Plugin path not found: ${D}`);
            return k(`Plugin path not found: ${D}`, {
                level: "error"
            }), t(F), Z.push({
                type: "generic-error",
                source: B,
                error: `Plugin directory not found at path: ${D}. Check that the marketplace entry has the correct path.`
            }), null
        }
        try {
            let F = H3(D, ".claude-plugin", "plugin.json"),
                E;
            try {
                E = u51(F, A.name, A.source)
            } catch {}
            let z = await tBA(B, A.source, E, H, A.version);
            X = await g51(D, B, z, A, H), k(`Copied local plugin ${A.name} to versioned cache: ${X}`)
        } catch (F) {
            let E = F instanceof Error ? F.message : String(F);
            k(`Failed to copy plugin ${A.name} to versioned cache: ${E}. Using marketplace path.`, {
                level: "warn"
            }), X = D
        }
    } else try {
        let H = await tBA(B, A.source, void 0, void 0, A.version),
            D = Fk(B, H);
        if (Y.existsSync(D)) k(`Using versioned cached plugin ${A.name} from ${D}`), X = D;
        else {
            let F = await C2A(A.source, {
                    manifest: {
                        name: A.name
                    }
                }),
                E = await tBA(B, A.source, F.manifest, F.path, A.version);
            if (X = await g51(F.path, B, E, A, void 0), F.path !== X) Y.rmSync(F.path, {
                recursive: !0,
                force: !0
            })
        }
    } catch (H) {
        let D = H instanceof Error ? H.message : String(H);
        return k(`Failed to cache plugin ${A.name}: ${D}`, {
            level: "error"
        }), t(H instanceof Error ? H : Error(D)), Z.push({
            type: "generic-error",
            source: B,
            error: `Failed to download/cache plugin ${A.name}: ${D}`
        }), null
    }
    let I = H3(X, ".claude-plugin", "plugin.json"),
        W = Y.existsSync(I),
        {
            plugin: K,
            errors: V
        } = V82(X, B, G, A.name, A.strict ?? !0);
    if (J.push(...V), !W) {
        if (K.manifest = {
                ...A,
                id: void 0,
                source: void 0,
                strict: void 0
            }, K.name = K.manifest.name, A.commands) {
            let H = Object.values(A.commands)[0];
            if (typeof A.commands === "object" && !Array.isArray(A.commands) && H && typeof H === "object" && (("source" in H) || ("content" in H))) {
                let D = {},
                    F = [];
                for (let [E, z] of Object.entries(A.commands)) {
                    if (!z || typeof z !== "object" || !z.source) continue;
                    let $ = H3(X, z.source);
                    if (Y.existsSync($)) F.push($), D[E] = z;
                    else k(`Command ${E} path ${z.source} from marketplace entry not found at ${$} for ${A.name}`, {
                        level: "warn"
                    }), t(Error(`Plugin component file not found: ${$} for ${A.name}`)), J.push({
                        type: "path-not-found",
                        source: B,
                        plugin: A.name,
                        path: $,
                        component: "commands"
                    })
                }
                if (F.length > 0) K.commandsPaths = F, K.commandsMetadata = D
            } else {
                let D = Array.isArray(A.commands) ? A.commands : [A.commands],
                    F = [];
                for (let E of D) {
                    if (typeof E !== "string") {
                        k(`Unexpected command format in marketplace entry for ${A.name}`, {
                            level: "error"
                        });
                        continue
                    }
                    let z = H3(X, E);
                    if (Y.existsSync(z)) F.push(z);
                    else k(`Command path ${E} from marketplace entry not found at ${z} for ${A.name}`, {
                        level: "warn"
                    }), t(Error(`Plugin component file not found: ${z} for ${A.name}`)), J.push({
                        type: "path-not-found",
                        source: B,
                        plugin: A.name,
                        path: z,
                        component: "commands"
                    })
                }
                if (F.length > 0) K.commandsPaths = F
            }
        }
        if (A.agents) {
            let H = Array.isArray(A.agents) ? A.agents : [A.agents],
                D = [];
            for (let F of H) {
                let E = H3(X, F);
                if (Y.existsSync(E)) D.push(E);
                else k(`Agent path ${F} from marketplace entry not found at ${E} for ${A.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${E} for ${A.name}`)), J.push({
                    type: "path-not-found",
                    source: B,
                    plugin: A.name,
                    path: E,
                    component: "agents"
                })
            }
            if (D.length > 0) K.agentsPaths = D
        }
        if (A.skills) {
            k(`Processing ${Array.isArray(A.skills)?A.skills.length:1} skill paths for plugin ${A.name}`);
            let H = Array.isArray(A.skills) ? A.skills : [A.skills],
                D = [];
            for (let F of H) {
                let E = H3(X, F);
                if (k(`Checking skill path: ${F} -> ${E} (exists: ${Y.existsSync(E)})`), Y.existsSync(E)) D.push(E);
                else k(`Skill path ${F} from marketplace entry not found at ${E} for ${A.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${E} for ${A.name}`)), J.push({
                    type: "path-not-found",
                    source: B,
                    plugin: A.name,
                    path: E,
                    component: "skills"
                })
            }
            if (k(`Found ${D.length} valid skill paths for plugin ${A.name}, setting skillsPaths`), D.length > 0) K.skillsPaths = D
        } else k(`Plugin ${A.name} has no entry.skills defined`);
        if (A.outputStyles) {
            let H = Array.isArray(A.outputStyles) ? A.outputStyles : [A.outputStyles],
                D = [];
            for (let F of H) {
                let E = H3(X, F);
                if (Y.existsSync(E)) D.push(E);
                else k(`Output style path ${F} from marketplace entry not found at ${E} for ${A.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${E} for ${A.name}`)), J.push({
                    type: "path-not-found",
                    source: B,
                    plugin: A.name,
                    path: E,
                    component: "output-styles"
                })
            }
            if (D.length > 0) K.outputStylesPaths = D
        }
        if (A.hooks) K.hooksConfig = A.hooks
    } else if (!A.strict && W && (A.commands || A.agents || A.skills || A.hooks || A.outputStyles)) {
        let H = Error(`Plugin ${A.name} has both plugin.json and marketplace manifest entries for commands/agents/skills/hooks/outputStyles. This is a conflict.`);
        return k(`Plugin ${A.name} has both plugin.json and marketplace manifest entries for commands/agents/skills/hooks/outputStyles. This is a conflict.`, {
            level: "error"
        }), t(H), Z.push({
            type: "generic-error",
            source: B,
            error: `Plugin ${A.name} has conflicting manifests: both plugin.json and marketplace entry specify components. Set strict: true in marketplace entry or remove component specs from one location.`
        }), null
    } else if (W) {
        if (A.commands) {
            let H = Object.values(A.commands)[0];
            if (typeof A.commands === "object" && !Array.isArray(A.commands) && H && typeof H === "object" && (("source" in H) || ("content" in H))) {
                let D = {
                        ...K.commandsMetadata || {}
                    },
                    F = [];
                for (let [E, z] of Object.entries(A.commands)) {
                    if (!z || typeof z !== "object" || !z.source) continue;
                    let $ = H3(X, z.source);
                    if (Y.existsSync($)) F.push($), D[E] = z;
                    else k(`Command ${E} path ${z.source} from marketplace entry not found at ${$} for ${A.name}`, {
                        level: "warn"
                    }), t(Error(`Plugin component file not found: ${$} for ${A.name}`)), J.push({
                        type: "path-not-found",
                        source: B,
                        plugin: A.name,
                        path: $,
                        component: "commands"
                    })
                }
                if (F.length > 0) K.commandsPaths = [...K.commandsPaths || [], ...F], K.commandsMetadata = D
            } else {
                let D = Array.isArray(A.commands) ? A.commands : [A.commands],
                    F = [];
                for (let E of D) {
                    if (typeof E !== "string") {
                        k(`Unexpected command format in marketplace entry for ${A.name}`, {
                            level: "error"
                        });
                        continue
                    }
                    let z = H3(X, E);
                    if (Y.existsSync(z)) F.push(z);
                    else k(`Command path ${E} from marketplace entry not found at ${z} for ${A.name}`, {
                        level: "warn"
                    }), t(Error(`Plugin component file not found: ${z} for ${A.name}`)), J.push({
                        type: "path-not-found",
                        source: B,
                        plugin: A.name,
                        path: z,
                        component: "commands"
                    })
                }
                if (F.length > 0) K.commandsPaths = [...K.commandsPaths || [], ...F]
            }
        }
        if (A.agents) {
            let H = Array.isArray(A.agents) ? A.agents : [A.agents],
                D = [];
            for (let F of H) {
                let E = H3(X, F);
                if (Y.existsSync(E)) D.push(E);
                else k(`Agent path ${F} from marketplace entry not found at ${E} for ${A.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${E} for ${A.name}`)), J.push({
                    type: "path-not-found",
                    source: B,
                    plugin: A.name,
                    path: E,
                    component: "agents"
                })
            }
            if (D.length > 0) K.agentsPaths = [...K.agentsPaths || [], ...D]
        }
        if (A.skills) {
            let H = Array.isArray(A.skills) ? A.skills : [A.skills],
                D = [];
            for (let F of H) {
                let E = H3(X, F);
                if (Y.existsSync(E)) D.push(E);
                else k(`Skill path ${F} from marketplace entry not found at ${E} for ${A.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${E} for ${A.name}`)), J.push({
                    type: "path-not-found",
                    source: B,
                    plugin: A.name,
                    path: E,
                    component: "skills"
                })
            }
            if (D.length > 0) K.skillsPaths = [...K.skillsPaths || [], ...D]
        }
        if (A.outputStyles) {
            let H = Array.isArray(A.outputStyles) ? A.outputStyles : [A.outputStyles],
                D = [];
            for (let F of H) {
                let E = H3(X, F);
                if (Y.existsSync(E)) D.push(E);
                else k(`Output style path ${F} from marketplace entry not found at ${E} for ${A.name}`, {
                    level: "warn"
                }), t(Error(`Plugin component file not found: ${E} for ${A.name}`)), J.push({
                    type: "path-not-found",
                    source: B,
                    plugin: A.name,
                    path: E,
                    component: "output-styles"
                })
            }
            if (D.length > 0) K.outputStylesPaths = [...K.outputStylesPaths || [], ...D]
        }
        if (A.hooks) K.hooksConfig = {
            ...K.hooksConfig || {},
            ...A.hooks
        }
    }
    return Z.push(...J), K
}
