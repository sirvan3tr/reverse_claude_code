async function zP3(A, Q) {
    let G = jA().statSync(A).size,
        Z = jA().readFileBytesSync(A),
        Y = BA1(Z);
    try {
        let J = await _DB(Z, Q, Y);
        return {
            type: "image",
            file: {
                base64: J.base64,
                type: J.mediaType,
                originalSize: G
            }
        }
    } catch (J) {
        t(J);
        try {
            let X = await Promise.resolve().then(() => l(qi1(), 1)),
                W = await (X.default || X)(Z).resize(400, 400, {
                    fit: "inside",
                    withoutEnlargement: !0
                }).jpeg({
                    quality: 20
                }).toBuffer();
            return H91(W, "jpeg", G)
        } catch (X) {
            t(X);
            let I = Y.split("/")[1] || "png";
            return H91(Z, I, G)
        }
    }
}
