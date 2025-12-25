async function bmB(A, Q, B) {
    return (await gT3({
        messages: A,
        tools: Q
    }, "token-count", async () => ({
        tokenCount: await B()
    }))).tokenCount
}
