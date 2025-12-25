async function ZW9(A) {
    if (n9 !== void 0) return n9;
    if (typeof A > "u") A = new URL("index_bg.wasm", void 0);
    let Q = AY7();
    if (typeof A === "string" || typeof Request === "function" && A instanceof Request || typeof URL === "function" && A instanceof URL) A = fetch(A);
    QY7(Q);
    let {
        instance: B,
        module: G
    } = await eZ7(await A, Q);
    return BY7(B, G)
}

