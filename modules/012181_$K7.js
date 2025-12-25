function $K7(A) {
    let Q = async (B, G, Z, Y, J) => {
        let X = await V$(B, G, Z, Y, J);
        if (X.behavior === "allow" || X.behavior === "deny") return X;
        let I = await A.call({
            tool_name: B.name,
            input: G,
            tool_use_id: J
        }, Z, Q, Y);
        if (Z.abortController.signal.aborted) return {
            behavior: "deny",
            message: "Permission prompt was aborted.",
            decisionReason: {
                type: "permissionPromptTool",
                permissionPromptToolName: B.name,
                toolResult: I
            }
        };
        let W = A.mapToolResultToToolResultBlockParam(I.data, "1");
        if (!W.content || !Array.isArray(W.content) || !W.content[0] || W.content[0].type !== "text" || typeof W.content[0].text !== "string") throw Error('Permission prompt tool returned an invalid result. Expected a single text block param with type="text" and a string text value.');
        return bfA(tD1.parse(R5(W.content[0].text)), A, G, Z)
    };
    return Q
}

