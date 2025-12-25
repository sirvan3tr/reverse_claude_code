async function EY7() {
    if (QM0) return;
    if (DG()) {
        let B = FY7();
        if (B) {
            let G = await B.arrayBuffer();
            await eO0(new Uint8Array(G)), QM0 = !0;
            return
        }
    }
    let A = DY7();
    if (!GM0(A)) throw Error(`resvg WASM file not found at: ${A}`);
    let Q = VW9(A);
    await eO0(Q), QM0 = !0
}
