async function DW7(A, Q) {
    let {
        messages: B,
        systemPrompt: G,
        userContext: Z,
        systemContext: Y,
        toolUseContext: J
    } = Q, X = k2A(J.readFileState), I = {
        ...J,
        readFileState: X
    };
    if (!jA().existsSync(A.path)) {
        mD1.delete(A.path);
        return
    }
    let K = await W3.call({
            file_path: A.path
        }, I),
        V = "",
        H = K.data;
    if (H.type === "text") V = H.file.content;
    let D = VW7(V);
    if (!D) {
        mD1.delete(A.path);
        return
    }
    let F = await cV9(V, A.path, D.title, D.instructions),
        E = async (z, $) => {
            if (z.name === j3 && typeof $ === "object" && $ !== null && "file_path" in $) {
                let L = $.file_path;
                if (typeof L === "string" && L === A.path) return {
                    behavior: "allow",
                    updatedInput: $
                }
            }
            return {
                behavior: "deny",
                message: `only ${j3} is allowed for ${A.path}`,
                decisionReason: {
                    type: "other",
                    reason: `only ${j3} is allowed`
                }
            }
        };
    for await (let z of B4A({
        agentDefinition: HW7(),
        promptMessages: [f0({
            content: F
        })],
        toolUseContext: I,
        canUseTool: E,
        isAsync: !0,
        forkContextMessages: B,
        querySource: "magic_docs",
        override: {
            systemPrompt: G,
            userContext: Z,
            systemContext: Y
        }
    }));
}
