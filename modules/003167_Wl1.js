class Wl1 {
    ids = new Map;
    styles = [];
    none;
    constructor() {
        this.none = this.intern([])
    }
    intern(A) {
        let Q = A.length === 0 ? "" : A.map((G) => G.code).join("\x00"),
            B = this.ids.get(Q);
        if (B === void 0) B = this.styles.length, this.styles.push(A.length === 0 ? [] : A), this.ids.set(Q, B);
        return B
    }
    get(A) {
        return this.styles[A] ?? []
    }
}

