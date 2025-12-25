class An {
    constructor() {
        fN.set(this, void 0), hN.set(this, void 0), M2(this, fN, new Uint8Array, "f"), M2(this, hN, null, "f")
    }
    decode(A) {
        if (A == null) return [];
        let Q = A instanceof ArrayBuffer ? new Uint8Array(A) : typeof A === "string" ? pLA(A) : A;
        M2(this, fN, qzB([p0(this, fN, "f"), Q]), "f");
        let B = [],
            G;
        while ((G = W63(p0(this, fN, "f"), p0(this, hN, "f"))) != null) {
            if (G.carriage && p0(this, hN, "f") == null) {
                M2(this, hN, G.index, "f");
                continue
            }
            if (p0(this, hN, "f") != null && (G.index !== p0(this, hN, "f") + 1 || G.carriage)) {
                B.push(Mn1(p0(this, fN, "f").subarray(0, p0(this, hN, "f") - 1))), M2(this, fN, p0(this, fN, "f").subarray(p0(this, hN, "f")), "f"), M2(this, hN, null, "f");
                continue
            }
            let Z = p0(this, hN, "f") !== null ? G.preceding - 1 : G.preceding,
                Y = Mn1(p0(this, fN, "f").subarray(0, Z));
            B.push(Y), M2(this, fN, p0(this, fN, "f").subarray(G.index), "f"), M2(this, hN, null, "f")
        }
        return B
    }
    flush() {
        if (!p0(this, fN, "f").length) return [];
        return this.decode(`
`)
    }
}

