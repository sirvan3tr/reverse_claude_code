async function y77(A) {
    try {
        let Q = await Fd("commands", A),
            B = T77(Q),
            G = [];
        for (let {
                baseDir: Z,
                filePath: Y,
                frontmatter: J,
                content: X,
                source: I
            }
            of B) try {
            let W = J.description ?? Um(X, "Custom command"),
                K = qP(J["allowed-tools"]),
                V = J["user-invocable"] === void 0 ? !0 : fH1(J["user-invocable"]),
                H = fH1(J["disable-model-invocation"]),
                D = J.model === "inherit" ? void 0 : J.model ? $K(J.model) : void 0,
                E = rL0(Y) ? pbA(Y) : void 0,
                z = x77({
                    baseDir: Z,
                    filePath: Y,
                    frontmatter: J,
                    content: X,
                    source: I
                });
            G.push({
                skill: AY9({
                    skillName: z,
                    displayName: void 0,
                    description: W,
                    hasUserSpecifiedDescription: !!J.description,
                    markdownContent: X,
                    allowedTools: K,
                    argumentHint: J["argument-hint"],
                    whenToUse: J.when_to_use,
                    version: J.version,
                    model: D,
                    disableModelInvocation: H,
                    userInvocable: V,
                    source: I,
                    baseDir: E,
                    loadedFrom: "commands_DEPRECATED"
                }),
                filePath: Y
            })
        } catch (W) {
            t(W instanceof Error ? W : Error(String(W)))
        }
        return G
    } catch (Q) {
        return t(Q instanceof Error ? Q : Error(String(Q))), []
    }
}

