var a7B = U((i7B) => {
    Object.defineProperty(i7B, "__esModule", {
        value: !0
    });
    i7B._export = void 0;
    var l7B = y9(),
        Mi8 = sqA();

    function Ri8(A, Q) {
        return new Promise((B) => {
            l7B.context.with((0, Mi8.suppressTracing)(l7B.context.active()), () => {
                A.export(Q, (G) => {
                    B(G)
                })
            })
        })
    }
    i7B._export = Ri8
});
