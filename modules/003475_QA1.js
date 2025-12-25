async function QA1() {
    let {
        commands: A,
        screenshotPath: Q
    } = TDB();
    try {
        eeA(A.checkImage, {
            stdio: "ignore"
        }), eeA(A.saveImage, {
            stdio: "ignore"
        });
        let B = jA().readFileBytesSync(Q),
            G = await fYA(B, B.length, "png"),
            Z = G.buffer.toString("base64"),
            Y = SDB(Z);
        return eeA(A.deleteFile, {
            stdio: "ignore"
        }), {
            base64: Z,
            mediaType: Y,
            dimensions: G.dimensions
        }
    } catch {
        return null
    }
}

