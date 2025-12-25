function Hg5(A, Q, B, G, Z) {
    try {
        let {
            name: Y,
            description: J
        } = B;
        if (!Y || typeof Y !== "string" || !J || typeof J !== "string") {
            let j = `Agent file ${A} is missing required '${!Y||typeof Y!=="string"?"name":"description"}' in frontmatter`;
            return k(j), null
        }
        J = J.replace(/\\n/g, `
`);
        let {
            color: X,
            model: I,
            forkContext: W
        } = B;
        if (W !== void 0 && W !== "true" && W !== "false") {
            let R = `Agent file ${A} has invalid forkContext value '${W}'. Must be 'true', 'false', or omitted.`;
            k(R)
        }
        let K = W === "true";
        if (K && I !== "inherit") {
            let R = `Agent file ${A} has forkContext: true but model is not 'inherit'. Overriding to 'inherit'. Agents with forkContext must use model: inherit to avoid context length mismatch.`;
            k(R), I = "inherit"
        }
        let V = I && typeof I === "string" && $ZA.includes(I);
        if (I && typeof I === "string" && !V) {
            let R = `Agent file ${A} has invalid model '${I}'. Valid options: ${$ZA.join(", ")}`;
            k(R)
        }
        let H = B.permissionMode,
            D = H && CT.includes(H);
        if (H && !D) {
            let R = `Agent file ${A} has invalid permissionMode '${H}'. Valid options: ${CT.join(", ")}`;
            k(R)
        }
        let F = Ig5(A, ".md"),
            E = z2A(B.tools),
            z = B.disallowedTools,
            $ = z !== void 0 ? z2A(z) : void 0,
            L = qP(B.skills),
            N = G.trim();
        return {
            baseDir: Q,
            agentType: Y,
            whenToUse: J,
            ...E !== void 0 ? {
                tools: E
            } : {},
            ...$ !== void 0 ? {
                disallowedTools: $
            } : {},
            ...L !== void 0 ? {
                skills: L
            } : {},
            getSystemPrompt: () => N,
            source: Z,
            filename: F,
            ...X && typeof X === "string" && Sk.includes(X) ? {
                color: X
            } : {},
            ...V ? {
                model: I
            } : {},
            ...D ? {
                permissionMode: H
            } : {},
            ...K ? {
                forkContext: K
            } : {}
        }
    } catch (Y) {
        let J = Y instanceof Error ? Y.message : String(Y);
        return k(`Error parsing agent from ${A}: ${J}`), t(Y instanceof Error ? Y : Error(String(Y))), null
    }
}
