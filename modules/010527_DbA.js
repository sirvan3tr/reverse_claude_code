function DbA(A, Q) {
    try {
        let B = A.mapToolResultToToolResultBlockParam(Q, "1");
        if (Array.isArray(B.content) && B.content.some((G) => G.type === "image")) return f0({
            content: B.content,
            isMeta: !0
        });
        return f0({
            content: `Result of calling the ${A.name} tool: ${JSON.stringify(B.content)}`,
            isMeta: !0
        })
    } catch {
        return f0({
            content: `Result of calling the ${A.name} tool: Error`,
            isMeta: !0
        })
    }
}

