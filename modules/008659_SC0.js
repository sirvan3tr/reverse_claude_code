function SC0() {
    return {
        ...PC0,
        inputSchema: ZDA,
        inputJSONSchema: {
            type: "object",
            properties: {
                ok: {
                    type: "boolean",
                    description: "Whether the condition was met"
                },
                reason: {
                    type: "string",
                    description: "Reason, if the condition was not met"
                }
            },
            required: ["ok"],
            additionalProperties: !1
        },
        async prompt() {
            return "Use this tool to return your verification result. You MUST call this tool exactly once at the end of your response."
        }
    }
}

