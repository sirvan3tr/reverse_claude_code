function GX9({
    tools: A,
    existingAgents: Q,
    onComplete: B
}) {
    let {
        wizardData: G
    } = qJ(), [Z, Y] = Z6A.useState(null), [, J] = LQ(), X = Z6A.useCallback(async () => {
        if (!G?.finalAgent) return;
        try {
            await DO0(G.location, G.finalAgent.agentType, G.finalAgent.whenToUse, G.finalAgent.tools, G.finalAgent.getSystemPrompt(), !0, G.finalAgent.color, G.finalAgent.model), J((W) => {
                if (!G.finalAgent) return W;
                let K = W.agentDefinitions.allAgents.concat(G.finalAgent);
                return {
                    ...W,
                    agentDefinitions: {
                        ...W.agentDefinitions,
                        activeAgents: Fb(K),
                        allAgents: K
                    }
                }
            }), n("tengu_agent_created", {
                agent_type: G.finalAgent.agentType,
                generation_method: G.wasGenerated ? "generated" : "manual",
                source: G.location,
                tool_count: G.finalAgent.tools?.length ?? "all",
                has_custom_model: !!G.finalAgent.model,
                has_custom_color: !!G.finalAgent.color
            }), B(`Created agent: ${V1.bold(G.finalAgent.agentType)}`)
        } catch (W) {
            Y(W instanceof Error ? W.message : "Failed to save agent")
        }
    }, [G, B, J]), I = Z6A.useCallback(async () => {
        if (!G?.finalAgent) return;
        try {
            await DO0(G.location, G.finalAgent.agentType, G.finalAgent.whenToUse, G.finalAgent.tools, G.finalAgent.getSystemPrompt(), !0, G.finalAgent.color, G.finalAgent.model), J((K) => {
                if (!G.finalAgent) return K;
                let V = K.agentDefinitions.allAgents.concat(G.finalAgent);
                return {
                    ...K,
                    agentDefinitions: {
                        ...K.agentDefinitions,
                        activeAgents: Fb(V),
                        allAgents: V
                    }
                }
            });
            let W = HO0({
                source: G.location,
                agentType: G.finalAgent.agentType
            });
            await or(W), n("tengu_agent_created", {
                agent_type: G.finalAgent.agentType,
                generation_method: G.wasGenerated ? "generated" : "manual",
                source: G.location,
                tool_count: G.finalAgent.tools?.length ?? "all",
                has_custom_model: !!G.finalAgent.model,
                has_custom_color: !!G.finalAgent.color,
                opened_in_editor: !0
            }), B(`Created agent: ${V1.bold(G.finalAgent.agentType)} and opened in editor. If you made edits, restart to load the latest version.`)
        } catch (W) {
            Y(W instanceof Error ? W.message : "Failed to save agent")
        }
    }, [G, B, J]);
    return Z6A.default.createElement(QX9, {
        tools: A,
        existingAgents: Q,
        onSave: X,
        onSaveAndEdit: I,
        error: Z
    })
}
