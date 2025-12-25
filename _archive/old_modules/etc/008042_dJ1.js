var dJ1 = U((vP2) => {
    Object.defineProperty(vP2, "__esModule", {
        value: !0
    });
    vP2.getDeepKeys = vP2.toJSON = void 0;
    var ey5 = ["function", "symbol", "undefined"],
        Av5 = ["constructor", "prototype", "__proto__"],
        Qv5 = Object.getPrototypeOf({});

    function Bv5() {
        let A = {},
            Q = this;
        for (let B of yP2(Q))
            if (typeof B === "string") {
                let G = Q[B],
                    Z = typeof G;
                if (!ey5.includes(Z)) A[B] = G
            } return A
    }
    vP2.toJSON = Bv5;

    function yP2(A, Q = []) {
        let B = [];
        while (A && A !== Qv5) B = B.concat(Object.getOwnPropertyNames(A), Object.getOwnPropertySymbols(A)), A = Object.getPrototypeOf(A);
        let G = new Set(B);
        for (let Z of Q.concat(Av5)) G.delete(Z);
        return G
    }
    vP2.getDeepKeys = yP2
});
