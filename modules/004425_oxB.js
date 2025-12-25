function oxB() {
    return Ke1(this, arguments, function*() {
        let Q = this.getReader();
        try {
            while (!0) {
                let {
                    done: B,
                    value: G
                } = yield r0A(Q.read());
                if (B) return yield r0A(void 0);
                yield yield r0A(G)
            }
        } finally {
            Q.releaseLock()
        }
    })
}

