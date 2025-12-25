function qv2(A, Q) {
    let B = f0({
            content: A
        }),
        G = Q.message.content.find((I) => {
            if (I.type !== "tool_use" || I.name !== n3) return !1;
            let W = I.input;
            return "prompt" in W && W.prompt === A
        });
    if (!G) return k(`Could not find matching AgentTool tool use for prompt: ${A.slice(0,50)}...`, {
        level: "error"
    }), [B];
    let Z = {
            ...Q,
            uuid: Hu5(),
            message: {
                ...Q.message,
                content: [G]
            }
        },
        Y = `### FORKING CONVERSATION CONTEXT ###
### ENTERING SUB-AGENT ROUTINE ###
Entered sub-agent context

PLEASE NOTE: 
- The messages above this point are from the main thread prior to sub-agent execution. They are provided as context only.
- Context messages may include tool_use blocks for tools that are not available in the sub-agent context. You should only use the tools specifically provided to you in the system prompt.
- Only complete the specific sub-agent task you have been assigned below.`,
        J = {
            status: "sub_agent_entered",
            description: "Entered sub-agent context",
            message: Y
        },
        X = f0({
            content: [{
                type: "tool_result",
                tool_use_id: G.id,
                content: [{
                    type: "text",
                    text: Y
                }]
            }],
            toolUseResult: J
        });
    return [Z, X, B]
}
