function B97(A, Q) {
    let B = KC(A);
    if (B?.type === "tool_result" && typeof B.content === "string" && Q.every((G) => G.type === "text")) return [...A.slice(0, -1), {
        ...B,
        content: [B.content, ...Q.map((G) => G.text)].map((G) => G.trim()).filter(Boolean).join(`

`)
    }];
    return [...A, ...Q]
}

