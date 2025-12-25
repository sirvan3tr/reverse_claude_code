async function S82(A, Q) {
    switch (A.type) {
        case "text":
            return [{
                type: "text",
                text: A.text
            }];
        case "image": {
            let B = Buffer.from(String(A.data), "base64"),
                G = await Y0A(B, void 0, A.mimeType);
            return [{
                type: "image",
                source: {
                    data: G.base64,
                    media_type: G.mediaType,
                    type: "base64"
                }
            }]
        }
        case "resource": {
            let B = A.resource,
                G = `[Resource from ${Q} at ${B.uri}] `;
            if ("text" in B) return [{
                type: "text",
                text: `${G}${B.text}`
            }];
            else if ("blob" in B)
                if (C85.has(B.mimeType ?? "")) {
                    let Y = Buffer.from(B.blob, "base64"),
                        J = await Y0A(Y, void 0, B.mimeType),
                        X = [];
                    if (G) X.push({
                        type: "text",
                        text: G
                    });
                    return X.push({
                        type: "image",
                        source: {
                            data: J.base64,
                            media_type: J.mediaType,
                            type: "base64"
                        }
                    }), X
                } else return [{
                    type: "text",
                    text: `${G}Base64 data (${B.mimeType||"unknown type"}) ${B.blob}`
                }];
            return []
        }
        case "resource_link": {
            let B = A,
                G = `[Resource link: ${B.name}] ${B.uri}`;
            if (B.description) G += ` (${B.description})`;
            return [{
                type: "text",
                text: G
            }]
        }
        default:
            return []
    }
}

