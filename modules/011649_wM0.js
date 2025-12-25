var wM0 = O(() => {
    o2();
    C31();
    UM0();
    UJ7 = m.object({
        async: m.literal(!0),
        asyncTimeout: m.number().optional()
    }), wJ7 = m.object({
        continue: m.boolean().describe("Whether Claude should continue after hook (default: true)").optional(),
        suppressOutput: m.boolean().describe("Hide stdout from transcript (default: false)").optional(),
        stopReason: m.string().describe("Message shown when continue is false").optional(),
        decision: m.enum(["approve", "block"]).optional(),
        reason: m.string().describe("Explanation for the decision").optional(),
        systemMessage: m.string().describe("Warning message shown to the user").optional(),
        hookSpecificOutput: m.union([m.object({
            hookEventName: m.literal("PreToolUse"),
            permissionDecision: m.enum(["allow", "deny", "ask"]).optional(),
            permissionDecisionReason: m.string().optional(),
            updatedInput: m.record(m.unknown()).optional()
        }), m.object({
            hookEventName: m.literal("UserPromptSubmit"),
            additionalContext: m.string().optional()
        }), m.object({
            hookEventName: m.literal("SessionStart"),
            additionalContext: m.string().optional()
        }), m.object({
            hookEventName: m.literal("SubagentStart"),
            additionalContext: m.string().optional()
        }), m.object({
            hookEventName: m.literal("PostToolUse"),
            additionalContext: m.string().optional(),
            updatedMCPToolOutput: m.unknown().describe("Updates the output for MCP tools").optional()
        }), m.object({
            hookEventName: m.literal("PostToolUseFailure"),
            additionalContext: m.string().optional()
        }), m.object({
            hookEventName: m.literal("PermissionRequest"),
            decision: m.union([m.object({
                behavior: m.literal("allow"),
                updatedInput: m.record(m.unknown()).optional(),
                updatedPermissions: m.array(VD1).optional()
            }), m.object({
                behavior: m.literal("deny"),
                message: m.string().optional(),
                interrupt: m.boolean().optional()
            })])
        })]).optional()
    }), HD1 = m.union([UJ7, wJ7])
});

