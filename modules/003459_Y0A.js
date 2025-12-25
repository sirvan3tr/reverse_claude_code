async function Y0A(A, Q = KLA, B) {
    let G = B?.split("/")[1] || "jpeg",
        Z = G === "jpg" ? "jpeg" : G;
    try {
        let Y = await Ni1(),
            J = await Y(A).metadata(),
            X = J.format || Z,
            I = A.length,
            W = {
                imageBuffer: A,
                metadata: J,
                format: X,
                maxBytes: Q,
                originalSize: I
            };
        if (I <= Q) return VLA(A, X, I);
        let K = await rQ3(W, Y);
        if (K) return K;
        if (X === "png") {
            let H = await tQ3(W, Y);
            if (H) return H
        }
        let V = await eQ3(W, 50, Y);
        if (V) return V;
        return await AB3(W, Y)
    } catch (Y) {
        return t(Y), {
            base64: A.toString("base64"),
            mediaType: `image/${Z}`,
            originalSize: A.length
        }
    }
}
