async function t3() {
    let A = jA(),
        Q = L31();
    if (!A.existsSync(Q)) return {};
    try {
        let B = A.readFileSync(Q, {
                encoding: "utf-8"
            }),
            G = JSON.parse(B),
            Z = l50.safeParse(G);
        if (!Z.success) {
            let Y = `Marketplace configuration file is corrupted: ${Z.error.errors.map((J)=>`${J.path.join(".")}: ${J.message}`).join(", ")}`;
            throw k(Y, {
                level: "error"
            }), new HU(Y, Q, G)
        }
        return Z.data
    } catch (B) {
        if (B instanceof HU) throw B;
        let G = `Failed to load marketplace configuration: ${B instanceof Error?B.message:String(B)}`;
        throw k(G, {
            level: "error"
        }), Error(G)
    }
}
