async function tQ3(A, Q) {
    let B = await Q(A.imageBuffer).resize(800, 800, {
        fit: "inside",
        withoutEnlargement: !0
    }).png({
        compressionLevel: 9,
        palette: !0,
        colors: 64
    }).toBuffer();
    if (B.length <= A.maxBytes) return VLA(B, "png", A.originalSize);
    return null
}
