var ln2 = U((pn2) => {
    Object.defineProperty(pn2, "__esModule", {
        value: !0
    });
    pn2.bindAll = void 0;

    function He5(A) {
        var Q = A.constructor.prototype;
        for (var B = 0, G = Object.getOwnPropertyNames(Q); B < G.length; B++) {
            var Z = G[B];
            if (Z !== "constructor") {
                var Y = Object.getOwnPropertyDescriptor(A.constructor.prototype, Z);
                if (!!Y && typeof Y.value === "function") A[Z] = A[Z].bind(A)
            }
        }
        return A
    }
    pn2.bindAll = He5
});
