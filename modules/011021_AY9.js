function AY9({
    skillName: A,
    displayName: Q,
    description: B,
    hasUserSpecifiedDescription: G,
    markdownContent: Z,
    allowedTools: Y,
    argumentHint: J,
    whenToUse: X,
    version: I,
    model: W,
    disableModelInvocation: K,
    userInvocable: V,
    source: H,
    baseDir: D,
    loadedFrom: F
}) {
    let E = `${B} (${ci(H)})`;
    return {
        type: "prompt",
        name: A,
        description: E,
        hasUserSpecifiedDescription: G,
        allowedTools: Y,
        argumentHint: J,
        whenToUse: X,
        version: I,
        model: W,
        disableModelInvocation: K,
        userInvocable: V,
        contentLength: Z.length,
        isEnabled: () => !0,
        isHidden: !V,
        progressMessage: "running",
        userFacingName() {
            return Q || A
        },
        source: H,
        loadedFrom: F,
        async getPromptForCommand(z, $) {
            let L = D ? `Base directory for this skill: ${D}

${Z}` : Z;
            if (z)
                if (L.includes("$ARGUMENTS")) L = L.replaceAll("$ARGUMENTS", z);
                else L = L + `

ARGUMENTS: ${z}`;
            return L = await PWA(L, {
                ...$,
                async getAppState() {
                    let N = await $.getAppState();
                    return {
                        ...N,
                        toolPermissionContext: {
                            ...N.toolPermissionContext,
                            alwaysAllowRules: {
                                ...N.toolPermissionContext.alwaysAllowRules,
                                command: Y
                            }
                        }
                    }
                }
            }, `/${A}`), [{
                type: "text",
                text: L
            }]
        }
    }
}
