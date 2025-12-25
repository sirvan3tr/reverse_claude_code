var XLB = U((mwG, JLB) => {
    var {
        defineProperty: N01,
        getOwnPropertyDescriptor: $Y3,
        getOwnPropertyNames: UY3
    } = Object, wY3 = Object.prototype.hasOwnProperty, qY3 = (A, Q) => N01(A, "name", {
        value: Q,
        configurable: !0
    }), NY3 = (A, Q) => {
        for (var B in Q) N01(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, LY3 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of UY3(Q))
                if (!wY3.call(A, Z) && Z !== B) N01(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = $Y3(Q, Z)) || G.enumerable
                })
        }
        return A
    }, OY3 = (A) => LY3(N01({}, "__esModule", {
        value: !0
    }), A), ZLB = {};
    NY3(ZLB, {
        buildQueryString: () => YLB
    });
    JLB.exports = OY3(ZLB);
    var qo1 = GLB();

    function YLB(A) {
        let Q = [];
        for (let B of Object.keys(A).sort()) {
            let G = A[B];
            if (B = (0, qo1.escapeUri)(B), Array.isArray(G))
                for (let Z = 0, Y = G.length; Z < Y; Z++) Q.push(`${B}=${(0,qo1.escapeUri)(G[Z])}`);
            else {
                let Z = B;
                if (G || typeof G === "string") Z += `=${(0,qo1.escapeUri)(G)}`;
                Q.push(Z)
            }
        }
        return Q.join("&")
    }
    qY3(YLB, "buildQueryString")
});
