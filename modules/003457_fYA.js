async function fYA(A, Q, B) {
    try {
        let Z = (await Ni1())(A),
            Y = await Z.metadata(),
            J = Y.format ?? B,
            X = J === "jpg" ? "jpeg" : J;
        if (!Y.width || !Y.height) {
            if (k("Image dimensions not available from metadata"), Q > KLA) return {
                buffer: await Z.jpeg({
                    quality: 80
                }).toBuffer(),
                mediaType: "jpeg"
            };
            return {
                buffer: A,
                mediaType: X
            }
        }
        let {
            width: I,
            height: W
        } = Y, K = I, V = W;
        if (Q <= KLA && K <= seA && V <= teA) return {
            buffer: A,
            mediaType: X,
            dimensions: {
                originalWidth: I,
                originalHeight: W,
                displayWidth: K,
                displayHeight: V
            }
        };
        if (K > seA) V = Math.round(V * seA / K), K = seA;
        if (V > teA) K = Math.round(K * teA / V), V = teA;
        let H = await Z.resize(K, V, {
            fit: "inside",
            withoutEnlargement: !0
        }).toBuffer();
        if (H.length > KLA) return {
            buffer: await Z.jpeg({
                quality: 80
            }).toBuffer(),
            mediaType: "jpeg",
            dimensions: {
                originalWidth: I,
                originalHeight: W,
                displayWidth: K,
                displayHeight: V
            }
        };
        return {
            buffer: H,
            mediaType: X,
            dimensions: {
                originalWidth: I,
                originalHeight: W,
                displayWidth: K,
                displayHeight: V
            }
        }
    } catch (G) {
        return t(G), {
            buffer: A,
            mediaType: B === "jpg" ? "jpeg" : B
        }
    }
}
