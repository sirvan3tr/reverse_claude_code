async function jDB(A, Q = KLA) {
    if (A.source.type !== "base64") return A;
    let B = Buffer.from(A.source.data, "base64");
    if (B.length <= Q) return A;
    let G = await Y0A(B, Q);
    return {
        type: "image",
        source: {
            type: "base64",
            media_type: G.mediaType,
            data: G.base64
        }
    }
}

