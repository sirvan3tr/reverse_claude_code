async function CP3(A, Q) {
    let G = jA().statSync(A).size;
    if (G === 0) throw Error(`Image file is empty: ${A}`);
    let Z = jA().readFileBytesSync(A),
        J = BA1(Z).split("/")[1] || "png";
    try {
        let X = await fYA(Z, G, J);
        return H91(X.buffer, X.mediaType, G, X.dimensions)
    } catch (X) {
        return t(X), H91(Z, J, G)
    }
}
