function VLA(A, Q, B) {
    let G = Q === "jpg" ? "jpeg" : Q;
    return {
        base64: A.toString("base64"),
        mediaType: `image/${G}`,
        originalSize: B
    }
}
