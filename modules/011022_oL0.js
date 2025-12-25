async function oL0(A, Q) {
    let B = jA(),
        G = [];
    try {
        if (!B.existsSync(A)) return [];
        let Z = B.readdirSync(A);
        for (let Y of Z) try {
            if (Y.isDirectory() || Y.isSymbolicLink()) {
                let J = KFA(A, Y.name),
                    X = KFA(J, "SKILL.md");
                if (B.existsSync(X)) {
                    let I = B.readFileSync(X, {
                            encoding: "utf-8"
                        }),
                        {
                            frontmatter: W,
                            content: K
                        } = NV(I),
                        V = Y.name,
                        H = W.description ?? Um(K, "Skill"),
                        D = qP(W["allowed-tools"]),
                        F = fH1(W["user-invocable"]),
                        E = fH1(W["disable-model-invocation"]),
                        z = W.model === "inherit" ? void 0 : W.model;
                    G.push({
                        skill: AY9({
                            skillName: V,
                            displayName: W.name,
                            description: H,
                            hasUserSpecifiedDescription: !!W.description,
                            markdownContent: K,
                            allowedTools: D,
                            argumentHint: W["argument-hint"],
                            whenToUse: W.when_to_use,
                            version: W.version,
                            model: z,
                            disableModelInvocation: E,
                            userInvocable: F,
                            source: Q,
                            baseDir: J,
                            loadedFrom: "skills"
                        }),
                        filePath: X
                    })
                }
            }
        } catch (J) {
            t(J instanceof Error ? J : Error(String(J)))
        }
    } catch (Z) {
        t(Z instanceof Error ? Z : Error(String(Z)))
    }
    return G
}

