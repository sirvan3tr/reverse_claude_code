function H91(A, Q, B, G) {
    return {
        type: "image",
        file: {
            base64: A.toString("base64"),
            type: `image/${Q}`,
            originalSize: B,
            dimensions: G
        }
    }
}
