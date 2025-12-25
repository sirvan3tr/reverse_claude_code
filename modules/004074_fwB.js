var fwB = U((XwG, bwB) => {
    var {
        defineProperty: G01,
        getOwnPropertyDescriptor: j73,
        getOwnPropertyNames: T73
    } = Object, P73 = Object.prototype.hasOwnProperty, ea1 = (A, Q) => G01(A, "name", {
        value: Q,
        configurable: !0
    }), S73 = (A, Q) => {
        for (var B in Q) G01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, x73 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of T73(Q))
                if (!P73.call(A, Z) && Z !== B) G01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = j73(Q, Z)) || G.enumerable
                })
        }
        return A
    }, y73 = (A) => x73(G01({}, "__esModule", {
        value: !0
    }), A), vwB = {};
    S73(vwB, {
        escapeUri: () => kwB,
        escapeUriPath: () => k73
    });
    bwB.exports = y73(vwB);
    var kwB = ea1((A) => encodeURIComponent(A).replace(/[!'()*]/g, v73), "escapeUri"),
        v73 = ea1((A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`, "hexEncode"),
        k73 = ea1((A) => A.split("/").map(kwB).join("/"), "escapeUriPath")
});
