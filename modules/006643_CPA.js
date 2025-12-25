function CPA(A, Q, B, G, Z, Y, J = {
    isSkillMode: !1
}) {
    try {
        let {
            frontmatter: X,
            content: I
        } = Q, W = X.description ?? Um(I, Y ? "Plugin skill" : "Plugin command"), K = qP(X["allowed-tools"]), V = X["argument-hint"], H = X.when_to_use, D = X.version, F = X.name, E = X.model === "inherit" ? void 0 : X.model ? $K(X.model) : void 0, z = X["disable-model-invocation"], $;
        if (J.isSkillMode) $ = z === void 0 ? !1 : F0(z);
        else $ = F0(z);
        let L = J.isSkillMode ? U65 : $65,
            N = `${W} (${L}:${B})`,
            M = J.isSkillMode ? !0 : !1;
        return {
            type: "prompt",
            name: A,
            description: N,
            hasUserSpecifiedDescription: !!X.description,
            allowedTools: K,
            argumentHint: V,
            whenToUse: H,
            version: D,
            model: E,
            disableModelInvocation: $,
            contentLength: I.length,
            source: "plugin",
            loadedFrom: Y || J.isSkillMode ? "plugin" : void 0,
            pluginInfo: {
                pluginManifest: G,
                repository: B
            },
            isEnabled: () => !0,
            isHidden: M,
            progressMessage: Y || J.isSkillMode ? "loading" : "running",
            userFacingName() {
                return F || A
            },
            async getPromptForCommand(R, j) {
                let P = J.isSkillMode ? `Base directory for this skill: ${Ko(Q.filePath)}

${I}` : I;
                if (R)
                    if (P.includes("$ARGUMENTS")) P = P.replaceAll("$ARGUMENTS", R);
                    else P = P + `

ARGUMENTS: ${R}`;
                return P = oG0(P, Z), P = await PWA(P, {
                    ...j,
                    async getAppState() {
                        let b = await j.getAppState();
                        return {
                            ...b,
                            toolPermissionContext: {
                                ...b.toolPermissionContext,
                                alwaysAllowRules: {
                                    ...b.toolPermissionContext.alwaysAllowRules,
                                    command: K
                                }
                            }
                        }
                    }
                }, `/${A}`), [{
                    type: "text",
                    text: P
                }]
            }
        }
    } catch (X) {
        return k(`Failed to create command from ${Q.filePath}: ${X}`, {
            level: "error"
        }), null
    }
}

