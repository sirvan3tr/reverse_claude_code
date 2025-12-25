function oK1(A, Q) {
    if (Q.length > 0) A.messages.push(f0({
        content: Q.map((B) => ({
            type: "text",
            text: B
        })),
        isMeta: !0
    }));
    return A
}
