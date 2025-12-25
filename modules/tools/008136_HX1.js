async function HX1(A, Q) {
    let B = gZ("tengu_tool_pear"),
        G = {
            name: A.name,
            description: await A.prompt({
                getToolPermissionContext: Q.getToolPermissionContext,
                tools: Q.tools,
                agents: Q.agents
            }),
            input_schema: "inputJSONSchema" in A && A.inputJSONSchema ? A.inputJSONSchema : wHA(A.inputSchema)
        };
    if (B && A.strict === !0 && Q.model && fg1(Q.model)) G.strict = !0;
    if (Q.betas?.includes(KcA) && A.input_examples) G.input_examples = A.input_examples;
    if (Q.deferLoading) G.defer_loading = !0;
    return G
}

