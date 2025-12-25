async function eQ3(A, Q, B) {
    let G = await B(A.imageBuffer).resize(600, 600, {
        fit: "inside",
        withoutEnlargement: !0
    }).jpeg({
        quality: Q
    }).toBuffer();
    if (G.length <= A.maxBytes) return VLA(G, "jpeg", A.originalSize);
    return null
}
