function Yv2({
    model: A,
    messagesLength: Q,
    temperature: B,
    betas: G,
    permissionMode: Z,
    querySource: Y,
    queryTracking: J
}) {
    n("tengu_api_query", {
        model: A,
        messagesLength: Q,
        temperature: B,
        provider: wj(),
        buildAgeMins: Zv2(),
        ...G?.length ? {
            betas: G.join(",")
        } : {},
        permissionMode: Z,
        querySource: Y,
        ...J ? {
            queryChainId: J.chainId,
            queryDepth: J.depth
        } : {},
        ...xF0()
    })
}

