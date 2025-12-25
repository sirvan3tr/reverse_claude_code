var le2 = async (A, Q, B, G) => {
    try {
        let Z = await Q.ensureConnected();
        if (A.logger.info(`[${A.serverName}] Server is connected: ${Z}. Received tool call: ${B} with args: ${JSON.stringify(G)}.`), Z) return await b07(A, Q, B, G);
        return ce2(A)
    } catch (Z) {
        if (A.logger.info(`[${A.serverName}] Error calling tool:`, Z), Z instanceof y4A) return ce2(A);
        return {
            content: [{
                type: "text",
                text: `Error calling tool, please try again. : ${Z instanceof Error?Z.message:String(Z)}`
            }],
            isError: !0
        }
    }
};
