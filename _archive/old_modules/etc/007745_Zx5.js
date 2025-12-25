async function Zx5(A, Q) {
    let B = A.length > 75 ? A.slice(0, 75) + "…" : A,
        G = "claude/task";
    try {
        let Z = Gx5.replace("{description}", A),
            Y = "<title>",
            X = (await jK({
                systemPrompt: [],
                userPrompt: Z,
                assistantPrompt: "<title>",
                signal: Q,
                options: {
                    querySource: "teleport_generate_title",
                    agents: [],
                    isNonInteractiveSession: !1,
                    hasAppendSystemPrompt: !1,
                    mcpTools: []
                }
            })).message.content[0];
        if (X?.type === "text") {
            let I = "<title>" + X.text.trim(),
                W = I.match(/<title>(.*?)<\/title>/s),
                K = W ? W[1]?.trim() : B,
                V = I.match(/<branch>(.*?)<\/branch>/s),
                H = V ? V[1]?.trim() : "claude/task";
            return {
                title: K || B,
                branchName: H || "claude/task"
            }
        }
    } catch (Z) {
        t(Error(`Error generating title and branch: ${Z}`))
    }
    return {
        title: B,
        branchName: "claude/task"
    }
}
