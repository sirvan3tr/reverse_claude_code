async function sG7(A) {
    let Q = jA(),
        B = sH1();
    if (!Q.existsSync(B)) Q.mkdirSync(B);
    let G = KyA();
    if (!Q.existsSync(G)) {
        let X = await TH0();
        Q.writeFileSync(G, X, {
            encoding: "utf-8",
            flush: !1,
            mode: 384
        })
    }
    let Z = await W3.call({
            file_path: G
        }, A),
        Y = "",
        J = Z.data;
    if (J.type === "text") Y = J.file.content;
    return {
        memoryPath: G,
        currentMemory: Y
    }
}
