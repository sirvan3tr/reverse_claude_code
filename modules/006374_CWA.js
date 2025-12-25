var CWA = O(() => {
    o2();
    u50 = m.enum(["local", "user", "project", "dynamic", "enterprise", "claudeai"]), E4Z = m.enum(["stdio", "sse", "sse-ide", "http", "ws", "sdk"]), m50 = m.object({
        type: m.literal("stdio").optional(),
        command: m.string().min(1, "Command cannot be empty"),
        args: m.array(m.string()).default([]),
        env: m.record(m.string()).optional()
    }), ke3 = m.object({
        type: m.literal("sse"),
        url: m.string(),
        headers: m.record(m.string()).optional(),
        headersHelper: m.string().optional()
    }), be3 = m.object({
        type: m.literal("sse-ide"),
        url: m.string(),
        ideName: m.string(),
        ideRunningInWindows: m.boolean().optional()
    }), fe3 = m.object({
        type: m.literal("ws-ide"),
        url: m.string(),
        ideName: m.string(),
        authToken: m.string().optional(),
        ideRunningInWindows: m.boolean().optional()
    }), he3 = m.object({
        type: m.literal("http"),
        url: m.string(),
        headers: m.record(m.string()).optional(),
        headersHelper: m.string().optional()
    }), ge3 = m.object({
        type: m.literal("ws"),
        url: m.string(),
        headers: m.record(m.string()).optional(),
        headersHelper: m.string().optional()
    }), ue3 = m.object({
        type: m.literal("sdk"),
        name: m.string()
    }), me3 = m.object({
        type: m.literal("claudeai-proxy"),
        url: m.string(),
        id: m.string()
    }), ba = m.union([m50, ke3, be3, fe3, he3, ge3, ue3, me3]), h02 = m.object({
        mcpServers: m.record(m.string(), ba)
    })
});
