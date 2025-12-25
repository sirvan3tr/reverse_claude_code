function W07(A, Q) {
    let B = [],
        G = A.trim();
    if (G) B.push({
        type: "text",
        text: G
    });
    for (let Z of Object.values(Q))
        if (Z.type === "image" && I07(Z.mediaType)) B.push({
            type: "image",
            source: {
                type: "base64",
                media_type: Z.mediaType,
                data: Z.content
            }
        });
    if (B.length === 0) B.push({
        type: "text",
        text: A
    });
    return B
}
