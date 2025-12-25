async function* ng5(A, Q, B, G, Z, Y, J, X, I, W) {
    if (J.pendingSteeringAttachments && J.pendingSteeringAttachments.length > 0) {
        let K = [];
        for (let V of J.pendingSteeringAttachments) {
            let H = V.attachment;
            if (H.type === "queued_command") {
                let D = f0({
                    content: H.prompt,
                    isMeta: !0
                });
                K.push(D)
            }
        }
        if (K.length > 0) {
            let V = {
                ...J,
                pendingSteeringAttachments: void 0
            };
            n("tengu_steering_attachment_resending", {
                queryChainId: J.queryTracking?.chainId,
                queryDepth: J.queryTracking?.depth
            }), yield* agentQueryLoop({
                messages: [...A, ...Q, ...K],
                systemPrompt: B,
                userContext: G,
                systemContext: Z,
                canUseTool: Y,
                toolUseContext: V,
                autoCompactTracking: I,
                fallbackModel: W,
                querySource: X
            })
        }
        return
    }
}
