async function qg5(A, Q, B) {
    try {
        let G = await Eb(t1()),
            Z = gy2(A);
        if (!Z) return {
            skillTokens: 0,
            skillInfo: {
                totalSkills: 0,
                includedSkills: 0,
                skillDetails: []
            }
        };
        let Y = await _yA([Z], Q, B),
            J = G.map((X) => ({
                name: X.userFacingName(),
                source: X.type === "prompt" ? X.source : "plugin",
                tokens: X.type === "prompt" && X.contentLength ? Math.ceil(X.contentLength / 4) : iG([X.name, X.description, X.whenToUse].filter(Boolean).join(" "))
            }));
        return {
            skillTokens: Y,
            skillInfo: {
                totalSkills: G.length,
                includedSkills: G.length,
                skillDetails: J
            }
        }
    } catch (G) {
        return t(G instanceof Error ? G : Error("Failed to count skill tokens")), {
            skillTokens: 0,
            skillInfo: {
                totalSkills: 0,
                includedSkills: 0,
                skillDetails: []
            }
        }
    }
}
