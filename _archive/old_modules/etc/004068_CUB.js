var CUB = U((lUG, zUB) => {
    var {
        defineProperty: d11,
        getOwnPropertyDescriptor: $33,
        getOwnPropertyNames: U33
    } = Object, w33 = Object.prototype.hasOwnProperty, ga1 = (A, Q) => d11(A, "name", {
        value: Q,
        configurable: !0
    }), q33 = (A, Q) => {
        for (var B in Q) d11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, N33 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of U33(Q))
                if (!w33.call(A, Z) && Z !== B) d11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = $33(Q, Z)) || G.enumerable
                })
        }
        return A
    }, L33 = (A) => N33(d11({}, "__esModule", {
        value: !0
    }), A), FUB = {};
    q33(FUB, {
        escapeUri: () => EUB,
        escapeUriPath: () => M33
    });
    zUB.exports = L33(FUB);
    var EUB = ga1((A) => encodeURIComponent(A).replace(/[!'()*]/g, O33), "escapeUri"),
        O33 = ga1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        M33 = ga1((A) => A.split("/").map(EUB).join("/"), "escapeUriPath")
});
