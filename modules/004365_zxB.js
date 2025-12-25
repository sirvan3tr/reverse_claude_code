var zxB = O(() => {
    pQ1();
    ZMA();
    ft1();
    iQ1();
    XMA();
    J$3 = {};
    ht1 = class ht1 extends Y$3 {
        _transform(A, Q, B) {
            this.push(A), this.loadedBytes += A.length;
            try {
                this.progressCallback({
                    loadedBytes: this.loadedBytes
                }), B()
            } catch (G) {
                B(G)
            }
        }
        constructor(A) {
            super();
            this.loadedBytes = 0, this.progressCallback = A
        }
    }
});

