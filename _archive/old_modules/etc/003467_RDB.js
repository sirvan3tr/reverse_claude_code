async function RDB(A) {
    if (A.source.type !== "base64") return {
        block: A
    };
    let Q = Buffer.from(A.source.data, "base64"),
        B = Q.length,
        Z = A.source.media_type?.split("/")[1] || "png",
        Y = await fYA(Q, B, Z);
    return {
        block: {
            type: "image",
            source: {
                type: "base64",
                media_type: `image/${Y.mediaType}`,
                data: Y.buffer.toString("base64")
            }
        },
        dimensions: Y.dimensions
    }
}
