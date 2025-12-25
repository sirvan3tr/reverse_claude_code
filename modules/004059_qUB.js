var qUB = U((iUG, wUB) => {
    var {
        defineProperty: p11,
        getOwnPropertyDescriptor: R33,
        getOwnPropertyNames: _33
    } = Object, j33 = Object.prototype.hasOwnProperty, T33 = (A, Q) => p11(A, "name", {
        value: Q,
        configurable: !0
    }), P33 = (A, Q) => {
        for (var B in Q) p11(A, B, {
            get: Q[B],
            enumerable: !0
        })
    }, S33 = (A, Q, B, G) => {
        if (Q && typeof Q === "object" || typeof Q === "function") {
            for (let Z of _33(Q))
                if (!j33.call(A, Z) && Z !== B) p11(A, Z, {
                    get: () => Q[Z],
                    enumerable: !(G = R33(Q, Z)) || G.enumerable
                })
        }
        return A
    }, x33 = (A) => S33(p11({}, "__esModule", {
        value: !0
    }), A), $UB = {};
    P33($UB, {
        buildQueryString: () => UUB
    });
    wUB.exports = x33($UB);
    var ua1 = CUB();

    function UUB(A) {
        let Q = [];
        for (let B of Object.keys(A).sort()) {
            let G = A[B];
            if (B = (0, ua1.escapeUri)(B), Array.isArray(G))
                for (let Z = 0, Y = G.length; Z < Y; Z++) Q.push(`${B}=${(0,ua1.escapeUri)(G[Z])}`);
            else {
                let Z = B;
                if (G || typeof G === "string") Z += `=${(0,ua1.escapeUri)(G)}`;
                Q.push(Z)
            }
        }
        return Q.join("&")
    }
    T33(UUB, "buildQueryString")
});
