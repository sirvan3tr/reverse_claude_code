function SD1(A) {
    return A.map((Q) => ({
        name: B7(Q.name),
        type: Q.type,
        hasTools: Q.type === "connected" && Q.capabilities?.tools !== void 0,
        hasResources: Q.type === "connected" && Q.capabilities?.resources !== void 0,
        hasPrompts: Q.type === "connected" && Q.capabilities?.prompts !== void 0,
        serverInfo: Q.type === "connected" && "serverInfo" in Q ? Q.serverInfo : void 0
    }))
}
