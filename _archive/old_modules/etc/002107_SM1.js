class SM1 {
    cache = new Map;
    ready = !1;
    constructor() {
        try {
            if (!VVQ(D7A())) sk4(D7A(), {
                recursive: !0
            });
            let A = tk4(D7A());
            for (let Q of A) {
                let B = decodeURIComponent(Q),
                    G = ek4(I$A.join(D7A(), Q), "utf8");
                this.cache.set(B, G)
            }
            this.ready = !0
        } catch (A) {
            t(A), this.ready = !0
        }
    }
    isReady() {
        return this.ready
    }
    isReadyResolver() {
        return this.ready ? Promise.resolve() : null
    }
    getProviderName() {
        return "FileSystemStorageProvider"
    }
    getItem(A) {
        return this.cache.get(A) ?? null
    }
    setItem(A, Q) {
        this.cache.set(A, Q);
        try {
            let B = encodeURIComponent(A);
            Ab4(I$A.join(D7A(), B), Q, "utf8")
        } catch (B) {
            t(B)
        }
    }
    removeItem(A) {
        this.cache.delete(A);
        let Q = encodeURIComponent(A),
            B = I$A.join(D7A(), Q);
        if (!VVQ(B)) return;
        try {
            Qb4(B)
        } catch (G) {
            t(G)
        }
    }
    getAllKeys() {
        return Array.from(this.cache.keys())
    }
}
