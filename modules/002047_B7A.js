var B7A = U((hIQ) => {
    Object.defineProperty(hIQ, "__esModule", {
        value: !0
    });
    hIQ._getSortedObject = hIQ._DJB2Object = hIQ._DJB2 = void 0;
    var tx4 = zcA(),
        ex4 = (A) => {
            let Q = 0;
            for (let B = 0; B < A.length; B++) {
                let G = A.charCodeAt(B);
                Q = (Q << 5) - Q + G, Q = Q & Q
            }
            return String(Q >>> 0)
        };
    hIQ._DJB2 = ex4;
    var Ay4 = (A, Q) => {
        return hIQ._DJB2(JSON.stringify(hIQ._getSortedObject(A, Q)))
    };
    hIQ._DJB2Object = Ay4;
    var Qy4 = (A, Q) => {
        if (A == null) return null;
        let B = Object.keys(A).sort(),
            G = {};
        return B.forEach((Z) => {
            let Y = A[Z];
            if (Q === 0 || (0, tx4._typeOf)(Y) !== "object") {
                G[Z] = Y;
                return
            }
            G[Z] = hIQ._getSortedObject(Y, Q != null ? Q - 1 : Q)
        }), G
    };
    hIQ._getSortedObject = Qy4
});
