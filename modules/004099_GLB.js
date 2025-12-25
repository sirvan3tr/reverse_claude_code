var GLB = U((uwG, BLB) => {
    var {
        defineProperty: q01,
        getOwnPropertyDescriptor: KY3,
        getOwnPropertyNames: VY3
    } = Object, HY3 = Object.prototype.hasOwnProperty, wo1 = (A, Q) => q01(A, "name", {
        value: Q,
        configurable: !0
    }), DY3 = (A, Q) => {
        for (var B in Q) q01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, FY3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of VY3(Q))
                if (!HY3.call(A, Z) && Z !== B) q01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = KY3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, EY3 = (A) => FY3(q01({}, "__esModule", {
        value: !0
    }), A), ALB = {};
    DY3(ALB, {
        escapeUri: () => QLB,
        escapeUriPath: () => CY3
    });
    BLB.exports = EY3(ALB);
    var QLB = wo1((A) => encodeURIComponent(A).replace(/[!'()*]/g, zY3), "escapeUri"),
        zY3 = wo1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        CY3 = wo1((A) => A.split("/").map(QLB).join("/"), "escapeUriPath")
});
