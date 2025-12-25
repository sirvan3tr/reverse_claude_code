async function rQ3(A, Q) {
    let B = [1, 0.75, 0.5, 0.25];
    for (let G of B) {
        let Z = Math.round((A.metadata.width || 2000) * G),
            Y = Math.round((A.metadata.height || 2000) * G),
            J = Q(A.imageBuffer).resize(Z, Y, {
                fit: "inside",
                withoutEnlargement: !0
            });
        J = sQ3(J, A.format);
        let X = await J.toBuffer();
        if (X.length <= A.maxBytes) return VLA(X, A.format, A.originalSize)
    }
    return null
}

