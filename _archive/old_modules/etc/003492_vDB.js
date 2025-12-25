async function vDB(A) {
    let Q = JB3(A);
    if (!Q) return null;
    let B = Q,
        G;
    try {
        if (GB3(B)) G = jA().readFileBytesSync(B);
        else {
            let I = YB3();
            if (I && B === QB3(I)) G = jA().readFileBytesSync(I)
        }
    } catch (I) {
        return t(I), null
    }
    if (!G) return null;
    let Z = BB3(B).slice(1).toLowerCase() || "png",
        Y = await fYA(G, G.length, Z),
        J = Y.buffer.toString("base64"),
        X = SDB(J);
    return {
        path: B,
        base64: J,
        mediaType: X,
        dimensions: Y.dimensions
    }
}
