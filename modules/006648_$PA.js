var $PA = O(() => {
    e2();
    HQ();
    kK();
    Q0();
    _31();
    wm();
    AB();
    rG0();
    J9();
    F2A = W0(async () => {
        let {
            enabled: A,
            errors: Q
        } = await u7(), B = [];
        if (Q.length > 0) k(`Plugin loading errors: ${Q.map((G)=>PR(G)).join(", ")}`);
        for (let G of A) {
            let Z = new Set;
            if (G.commandsPath) try {
                let Y = await m62(G.commandsPath, G.name, G.source, G.manifest, G.path, {
                    isSkillMode: !1
                }, Z);
                if (B.push(...Y), Y.length > 0) k(`Loaded ${Y.length} commands from plugin ${G.name} default directory`)
            } catch (Y) {
                k(`Failed to load commands from plugin ${G.name} default directory: ${Y}`, {
                    level: "error"
                })
            }
            if (G.commandsPaths) {
                k(`Plugin ${G.name} has commandsPaths: ${G.commandsPaths.join(", ")}`);
                for (let Y of G.commandsPaths) try {
                    let J = jA(),
                        X = J.statSync(Y);
                    if (k(`Checking commandPath ${Y} - isDirectory: ${X.isDirectory()}, isFile: ${X.isFile()}`), X.isDirectory()) {
                        let I = await m62(Y, G.name, G.source, G.manifest, G.path, {
                            isSkillMode: !1
                        }, Z);
                        if (B.push(...I), I.length > 0) k(`Loaded ${I.length} commands from plugin ${G.name} custom path: ${Y}`);
                        else k(`Warning: No commands found in plugin ${G.name} custom directory: ${Y}. Expected .md files or SKILL.md in subdirectories.`, {
                            level: "warn"
                        })
                    } else if (X.isFile() && Y.endsWith(".md")) {
                        if (Ex(J, Y, Z)) continue;
                        let I = J.readFileSync(Y, {
                                encoding: "utf-8"
                            }),
                            {
                                frontmatter: W,
                                content: K
                            } = NV(I),
                            V, H;
                        if (G.commandsMetadata) {
                            for (let [z, $] of Object.entries(G.commandsMetadata))
                                if ($.source) {
                                    let L = QKA(G.path, $.source);
                                    if (Y === L) {
                                        V = `${G.name}:${z}`, H = $;
                                        break
                                    }
                                }
                        }
                        if (!V) V = `${G.name}:${BKA(Y).replace(/\.md$/,"")}`;
                        let D = H ? {
                                ...W,
                                ...H.description && {
                                    description: H.description
                                },
                                ...H.argumentHint && {
                                    "argument-hint": H.argumentHint
                                },
                                ...H.model && {
                                    model: H.model
                                },
                                ...H.allowedTools && {
                                    "allowed-tools": H.allowedTools.join(",")
                                }
                            } : W,
                            F = {
                                filePath: Y,
                                baseDir: Ko(Y),
                                frontmatter: D,
                                content: K
                            },
                            E = CPA(V, F, G.source, G.manifest, G.path, !1);
                        if (E) B.push(E), k(`Loaded command from plugin ${G.name} custom file: ${Y}${H?" (with metadata override)":""}`)
                    }
                } catch (J) {
                    k(`Failed to load commands from plugin ${G.name} custom path ${Y}: ${J}`, {
                        level: "error"
                    })
                }
            }
            if (G.commandsMetadata) {
                for (let [Y, J] of Object.entries(G.commandsMetadata))
                    if (J.content && !J.source) try {
                        let {
                            frontmatter: X,
                            content: I
                        } = NV(J.content), W = {
                            ...X,
                            ...J.description && {
                                description: J.description
                            },
                            ...J.argumentHint && {
                                "argument-hint": J.argumentHint
                            },
                            ...J.model && {
                                model: J.model
                            },
                            ...J.allowedTools && {
                                "allowed-tools": J.allowedTools.join(",")
                            }
                        }, K = `${G.name}:${Y}`, V = {
                            filePath: `<inline:${K}>`,
                            baseDir: G.path,
                            frontmatter: W,
                            content: I
                        }, H = CPA(K, V, G.source, G.manifest, G.path, !1);
                        if (H) B.push(H), k(`Loaded inline content command from plugin ${G.name}: ${K}`)
                    } catch (X) {
                        k(`Failed to load inline content command ${Y} from plugin ${G.name}: ${X}`, {
                            level: "error"
                        })
                    }
            }
        }
        return k(`Total plugin commands loaded: ${B.length}`), B
    });
    sG0 = W0(async () => {
        let {
            enabled: A,
            errors: Q
        } = await u7(), B = [];
        if (Q.length > 0) k(`Plugin loading errors: ${Q.map((G)=>PR(G)).join(", ")}`);
        k(`getPluginSkills: Processing ${A.length} enabled plugins`);
        for (let G of A) {
            let Z = new Set;
            if (k(`Checking plugin ${G.name}: skillsPath=${G.skillsPath?"exists":"none"}, skillsPaths=${G.skillsPaths?G.skillsPaths.length:0} paths`), G.skillsPath) {
                k(`Attempting to load skills from plugin ${G.name} default skillsPath: ${G.skillsPath}`);
                try {
                    let Y = await d62(G.skillsPath, G.name, G.source, G.manifest, G.path, Z);
                    B.push(...Y), k(`Loaded ${Y.length} skills from plugin ${G.name} default directory`)
                } catch (Y) {
                    k(`Failed to load skills from plugin ${G.name} default directory: ${Y}`, {
                        level: "error"
                    })
                }
            }
            if (G.skillsPaths) {
                k(`Attempting to load skills from plugin ${G.name} skillsPaths: ${G.skillsPaths.join(", ")}`);
                for (let Y of G.skillsPaths) try {
                    k(`Loading from skillPath: ${Y} for plugin ${G.name}`);
                    let J = await d62(Y, G.name, G.source, G.manifest, G.path, Z);
                    B.push(...J), k(`Loaded ${J.length} skills from plugin ${G.name} custom path: ${Y}`)
                } catch (J) {
                    k(`Failed to load skills from plugin ${G.name} custom path ${Y}: ${J}`, {
                        level: "error"
                    })
                }
            }
        }
        return k(`Total plugin skills loaded: ${B.length}`), B
    })
});
