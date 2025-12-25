function GX(A) {
    let Q = !1;
    return A.flatMap((B) => {
        switch (B.type) {
            case "assistant":
                return Q = Q || B.message.content.length > 1, B.message.content.map((G) => {
                    let Z = Q ? U_() : B.uuid;
                    return {
                        type: "assistant",
                        timestamp: B.timestamp,
                        message: {
                            ...B.message,
                            content: [G],
                            context_management: B.message.context_management ?? null
                        },
                        isMeta: B.isMeta,
                        requestId: B.requestId,
                        uuid: Z,
                        error: B.error,
                        isApiErrorMessage: B.isApiErrorMessage
                    }
                });
            case "attachment":
                return [B];
            case "progress":
                return [B];
            case "system":
                return [B];
            case "user": {
                if (typeof B.message.content === "string") {
                    let Z = Q ? U_() : B.uuid;
                    return [{
                        ...B,
                        uuid: Z,
                        message: {
                            ...B.message,
                            content: [{
                                type: "text",
                                text: B.message.content
                            }]
                        }
                    }]
                }
                Q = Q || B.message.content.length > 1;
                let G = 0;
                return B.message.content.map((Z) => {
                    let Y = Z.type === "image",
                        J = Y && B.imagePasteIds ? B.imagePasteIds[G] : void 0;
                    if (Y) G++;
                    return {
                        ...f0({
                            content: [Z],
                            toolUseResult: B.toolUseResult,
                            isMeta: B.isMeta,
                            isVisibleInTranscriptOnly: B.isVisibleInTranscriptOnly,
                            timestamp: B.timestamp,
                            imagePasteIds: J !== void 0 ? [J] : void 0
                        }),
                        uuid: Q ? U_() : B.uuid
                    }
                })
            }
        }
    })
}

