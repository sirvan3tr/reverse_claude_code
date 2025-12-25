var vLB = U((cwG, M01) => {
    var {
        defineProperty: L01,
        getOwnPropertyDescriptor: oY3,
        getOwnPropertyNames: rY3
    } = Object, sY3 = Object.prototype.hasOwnProperty, jo1 = (A, Q) => L01(A, "name", {
        value: Q,
        configurable: !0
    }), tY3 = (A, Q) => {
        for (var B in Q) L01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, Ro1 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of rY3(Q))
                if (!sY3.call(A, Z) && Z !== B) L01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = oY3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, jLB = (A, Q, B) => (Ro1(A, Q, "default"), B && Ro1(B, Q, "default")), eY3 = (A) => Ro1(L01({}, "__esModule", {
        value: !0
    }), A), O01 = {};
    tY3(O01, {
        Uint8ArrayBlobAdapter: () => _o1
    });
    M01.exports = eY3(O01);
    var TLB = Co1(),
        PLB = rNB();

    function SLB(A, Q = "utf-8") {
        if (Q === "base64") return (0, TLB.toBase64)(A);
        return (0, PLB.toUtf8)(A)
    }
    jo1(SLB, "transformToString");

    function xLB(A, Q) {
        if (Q === "base64") return _o1.mutate((0, TLB.fromBase64)(A));
        return _o1.mutate((0, PLB.fromUtf8)(A))
    }
    jo1(xLB, "transformFromString");
    var yLB = class A extends Uint8Array {
        static fromString(Q, B = "utf-8") {
            switch (typeof Q) {
                case "string":
                    return xLB(Q, B);
                default:
                    throw Error(`Unsupported conversion from ${typeof Q} to Uint8ArrayBlobAdapter.`)
            }
        }
        static mutate(Q) {
            return Object.setPrototypeOf(Q, A.prototype), Q
        }
        transformToString(Q = "utf-8") {
            return SLB(this, Q)
        }
    };
    jo1(yLB, "Uint8ArrayBlobAdapter");
    var _o1 = yLB;
    jLB(O01, eNB(), M01.exports);
    jLB(O01, _LB(), M01.exports)
});
