async function b07(A, Q, B, G) {
    let Z = await Q.callTool(B, G);
    if (A.logger.info(`[${A.serverName}] Received result from socket bridge: ${JSON.stringify(Z)}`), Z === null || Z === void 0) return {
        content: [{
            type: "text",
            text: "Tool execution completed"
        }]
    };
    let {
        result: Y,
        error: J
    } = Z, X = J || Y, I = !!J;
    if (!X) return {
        content: [{
            type: "text",
            text: "Tool execution completed"
        }]
    };
    if (I && f07(X.content)) A.onAuthenticationError();
    let {
        content: W
    } = X;
    if (W && Array.isArray(W)) {
        if (I) return {
            content: W.map((V) => {
                if (typeof V === "object" && V !== null && "type" in V) return V;
                return {
                    type: "text",
                    text: String(V)
                }
            }),
            isError: !0
        };
        return {
            content: W.map((V) => {
                if (typeof V === "object" && V !== null && "type" in V && "source" in V) {
                    let H = V;
                    if (H.type === "image" && typeof H.source === "object" && H.source !== null && "data" in H.source) return {
                        type: "image",
                        data: H.source.data,
                        mimeType: "media_type" in H.source ? H.source.media_type || "image/png" : "image/png"
                    }
                }
                if (typeof V === "object" && V !== null && "type" in V) return V;
                return {
                    type: "text",
                    text: String(V)
                }
            }),
            isError: I
        }
    }
    if (typeof W === "string") return {
        content: [{
            type: "text",
            text: W
        }],
        isError: I
    };
    return A.logger.warn(`[${A.serverName}] Unexpected result format from socket bridge`, Z), {
        content: [{
            type: "text",
            text: JSON.stringify(Z)
        }],
        isError: I
    }
}

