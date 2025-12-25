class jzB {
    constructor() {
        this.event = null, this.data = [], this.chunks = []
    }
    decode(A) {
        if (A.endsWith("\r")) A = A.substring(0, A.length - 1);
        if (!A) {
            if (!this.event && !this.data.length) return null;
            let Z = {
                event: this.event,
                data: this.data.join(`
`),
                raw: this.chunks
            };
            return this.event = null, this.data = [], this.chunks = [], Z
        }
        if (this.chunks.push(A), A.startsWith(":")) return null;
        let [Q, B, G] = F63(A, ":");
        if (G.startsWith(" ")) G = G.substring(1);
        if (Q === "event") this.event = G;
        else if (Q === "data") this.data.push(G);
        return null
    }
}

