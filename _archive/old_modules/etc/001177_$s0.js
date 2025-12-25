class $s0 {
    cache = new Map;
    maxCacheSize = 1000;
    readFile(A) {
        let Q = jA(),
            B;
        try {
            B = Q.statSync(A)
        } catch (X) {
            throw this.cache.delete(A), X
        }
        let G = A,
            Z = this.cache.get(G);
        if (Z && Z.mtime === B.mtimeMs) return {
            content: Z.content,
            encoding: Z.encoding
        };
        let Y = wE(A),
            J = Q.readFileSync(A, {
                encoding: Y
            }).replaceAll(`\r
`, `
`);
        if (this.cache.set(G, {
                content: J,
                encoding: Y,
                mtime: B.mtimeMs
            }), this.cache.size > this.maxCacheSize) {
            let X = this.cache.keys().next().value;
            if (X) this.cache.delete(X)
        }
        return {
            content: J,
            encoding: Y
        }
    }
    clear() {
        this.cache.clear()
    }
    invalidate(A) {
        this.cache.delete(A)
    }
    getStats() {
        return {
            size: this.cache.size,
            entries: Array.from(this.cache.keys())
        }
    }
}
