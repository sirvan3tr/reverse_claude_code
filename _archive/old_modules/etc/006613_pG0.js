async function pG0(A) {
    let Q = jA();
    if (!Q.existsSync(A)) throw Error(`Zip file does not exist: ${A}`);
    try {
        let B = Q.readFileBytesSync(A),
            G = B.length;
        return await new Promise((Y, J) => {
            let X = {
                    fileCount: 0,
                    totalUncompressedSize: 0,
                    compressedSize: G,
                    errors: []
                },
                I = kQ2(new Uint8Array(B), {
                    filter: (W) => {
                        let K = X65(W, X);
                        if (!K.isValid) return J(Error(K.error)), I(), !1;
                        return !0
                    }
                }, (W, K) => {
                    if (W) J(Error(`Failed to unzip file: ${W.message||String(W)}`));
                    else k(`Zip extraction completed: ${X.fileCount} files, ${Math.round(X.totalUncompressedSize/1024)}KB uncompressed`), Y(K)
                })
        })
    } catch (B) {
        let G = B instanceof Error ? B.message : String(B);
        throw Error(`Failed to read or unzip file: ${G}`)
    }
}
