var bD1 = O(() => {
    OIA();
    wI7 = pB.object({
        command: pB.literal("servers")
    }), sM0 = pB.array(pB.object({
        name: pB.string(),
        type: pB.string(),
        hasTools: pB.boolean().optional(),
        hasResources: pB.boolean().optional(),
        hasPrompts: pB.boolean().optional(),
        serverInfo: pB.object({
            name: pB.string(),
            version: pB.string()
        }).optional()
    })), qI7 = pB.object({
        command: pB.literal("tools"),
        params: pB.object({
            server: pB.string().optional()
        }).optional()
    }), tM0 = pB.array(pB.object({
        server: pB.string(),
        name: pB.string(),
        description: pB.string().optional(),
        fullName: pB.string()
    })), NI7 = pB.object({
        command: pB.literal("info"),
        params: pB.object({
            server: pB.string(),
            toolName: pB.string()
        })
    }), ZV9 = pB.object({
        server: pB.string(),
        name: pB.string(),
        fullName: pB.string(),
        description: pB.string(),
        inputSchema: pB.record(pB.string(), pB.unknown())
    }).or(pB.null()), LI7 = pB.object({
        command: pB.literal("call"),
        params: pB.object({
            server: pB.string(),
            tool: pB.string(),
            args: pB.record(pB.string(), pB.unknown()),
            timeoutMs: pB.number().optional()
        })
    }), OI7 = pB.object({
        command: pB.literal("grep"),
        params: pB.object({
            pattern: pB.string(),
            ignoreCase: pB.boolean().optional()
        })
    }), YV9 = pB.array(pB.object({
        server: pB.string(),
        name: pB.string(),
        fullName: pB.string(),
        description: pB.string()
    })), MI7 = pB.object({
        command: pB.literal("resources"),
        params: pB.object({
            server: pB.string().optional()
        }).optional()
    }), JV9 = pB.array(pB.object({
        uri: pB.string(),
        name: pB.string().optional(),
        description: pB.string().optional(),
        mimeType: pB.string().optional(),
        server: pB.string()
    })), RI7 = pB.object({
        command: pB.literal("read"),
        params: pB.object({
            server: pB.string(),
            uri: pB.string(),
            timeoutMs: pB.number().optional()
        })
    }), XV9 = pB.discriminatedUnion("command", [wI7, qI7, NI7, LI7, OI7, MI7, RI7])
});
