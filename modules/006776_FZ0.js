async function FZ0(A, Q, B) {
    if (A && typeof A === "object") {
        if ("toolResult" in A) return {
            content: String(A.toolResult),
            type: "toolResult"
        };
        if ("structuredContent" in A && A.structuredContent !== void 0) return {
            content: JSON.stringify(A.structuredContent),
            type: "structuredContent",
            schema: i51(A.structuredContent)
        };
        if ("content" in A && Array.isArray(A.content)) {
            let Z = (await Promise.all(A.content.map((Y) => S82(Y, B)))).flat();
            return {
                content: Z,
                type: "contentArray",
                schema: i51(Z)
            }
        }
    }
    let G = `Unexpected response format from tool ${Q}`;
    throw pY(B, G), Error(G)
}

