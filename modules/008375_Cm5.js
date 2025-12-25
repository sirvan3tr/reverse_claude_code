async function Cm5() {
    let A = jA();
    if (DG()) {
        let J = await Dk2("tree-sitter.wasm"),
            X = await Dk2("tree-sitter-bash.wasm");
        if (J && X) {
            await tyA.init({
                wasmBinary: J
            }), gHA = new tyA, eyA = await vX1.load(X), gHA.setLanguage(eyA), k("tree-sitter: loaded from embedded"), n("tengu_tree_sitter_load", {
                success: !0,
                from_embedded: !0
            });
            return
        }
    }
    let B = Em5(),
        G = !1,
        Z = G ? kX1(B, "web-tree-sitter", "tree-sitter.wasm") : kX1(B, "tree-sitter.wasm"),
        Y = G ? kX1(B, "tree-sitter-bash", "tree-sitter-bash.wasm") : kX1(B, "tree-sitter-bash.wasm");
    if (!A.existsSync(Z) || !A.existsSync(Y)) {
        k("tree-sitter: WASM files not found"), n("tengu_tree_sitter_load", {
            success: !1
        });
        return
    }
    await tyA.init({
        locateFile: (J) => J.endsWith("tree-sitter.wasm") ? Z : J
    }), gHA = new tyA, eyA = await vX1.load(A.readFileBytesSync(Y)), gHA.setLanguage(eyA), k("tree-sitter: loaded from disk"), n("tengu_tree_sitter_load", {
        success: !0,
        from_embedded: !1
    })
}
