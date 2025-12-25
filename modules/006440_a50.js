function a50(A) {
    let Q = jA();
    try {
        let B = A;
        if (Q.existsSync(A) && Q.statSync(A).isDirectory()) {
            let G = K$(A, ".claude-plugin", "marketplace.json");
            if (Q.existsSync(G)) B = G;
            else throw Error(`Invalid cached directory at ${A}: missing .claude-plugin/marketplace.json`)
        }
        if (!Q.existsSync(B)) throw Error(`Marketplace file not found at ${B}`);
        return XQ2(B, qWA)
    } catch (B) {
        if (B instanceof HU) throw B;
        throw B
    }
}

