var WS = O(() => {
    e2();
    o2();
    N0();
    Q0();
    c1();
    wm();
    J9();
    kP();
    Sy2();
    UPA();
    bN();
    xy2 = m.object({
        description: m.string().min(1, "Description cannot be empty"),
        tools: m.array(m.string()).optional(),
        disallowedTools: m.array(m.string()).optional(),
        prompt: m.string().min(1, "Prompt cannot be empty"),
        model: m.enum($ZA).optional(),
        permissionMode: m.enum(CT).optional()
    }), Wg5 = m.record(m.string(), xy2);
    vy2 = W0(async (A) => {
        try {
            let Q = await Fd("agents", A),
                B = [],
                G = Q.map(({
                    filePath: I,
                    baseDir: W,
                    frontmatter: K,
                    content: V,
                    source: H
                }) => {
                    let D = Hg5(I, W, K, V, H);
                    if (!D) {
                        let F = Kg5(K);
                        return B.push({
                            path: I,
                            error: F
                        }), k(`Failed to parse agent from ${I}: ${F}`), n("tengu_agent_parse_error", {
                            error: F,
                            location: H
                        }), null
                    }
                    return D
                }).filter((I) => I !== null),
                Z = await E2A(),
                J = [...zF0(), ...Z, ...G],
                X = Fb(J);
            for (let I of X)
                if (I.color) kKA(I.agentType, I.color);
            return {
                activeAgents: X,
                allAgents: J,
                failedFiles: B.length > 0 ? B : void 0
            }
        } catch (Q) {
            let B = Q instanceof Error ? Q.message : String(Q);
            k(`Error loading agent definitions: ${B}`), t(Q instanceof Error ? Q : Error(String(Q)));
            let G = zF0();
            return {
                activeAgents: G,
                allAgents: G,
                failedFiles: [{
                    path: "unknown",
                    error: B
                }]
            }
        }
    })
});

