async function AB3(A, Q) {
    let B = await Q(A.imageBuffer).resize(400, 400, {
        fit: "inside",
        withoutEnlargement: !0
    }).jpeg({
        quality: 20
    }).toBuffer();
    return VLA(B, "jpeg", A.originalSize)
}

