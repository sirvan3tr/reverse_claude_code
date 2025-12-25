async function XzB(A) {
    let Q = jA(),
        G = Q.statSync(A).size;
    if (G === 0) throw Error(`PDF file is empty: ${A}`);
    if (G > JzB) throw Error(`PDF file size (${HI(G)}) exceeds maximum allowed size (${HI(JzB)}). PDF files must be less than 32MB.`);
    let Y = Q.readFileBytesSync(A).toString("base64");
    return {
        type: "pdf",
        file: {
            filePath: A,
            base64: Y,
            originalSize: G
        }
    }
}
