async function V65(A, Q, B) {
    let G = jA();
    if (B) B("Extracting files...");
    G.mkdirSync(Q);
    let Z = 0,
        Y = Object.keys(A).length;
    for (let [J, X] of Object.entries(A)) {
        let I = Wo(Q, J),
            W = I65(I);
        if (W !== Q && !G.existsSync(W)) G.mkdirSync(W);
        if (J.endsWith(".json") || J.endsWith(".js") || J.endsWith(".ts") || J.endsWith(".txt") || J.endsWith(".md") || J.endsWith(".yml") || J.endsWith(".yaml")) {
            let V = new TextDecoder().decode(X);
            G.writeFileSync(I, V, {
                encoding: "utf-8",
                flush: !1
            })
        } else v62(I, Buffer.from(X));
        if (Z++, B && Z % 10 === 0) B(`Extracted ${Z}/${Y} files`)
    }
    if (k(`Extracted ${Z} files to ${Q}`), B) B(`Extraction complete (${Z} files)`)
}
