var Gp1 = U((fQB) => {
    Object.defineProperty(fQB, "__esModule", {
        value: !0
    });
    fQB.createConstMap = void 0;

    function Xv8(A) {
        let Q = {},
            B = A.length;
        for (let G = 0; G < B; G++) {
            let Z = A[G];
            if (Z) Q[String(Z).toUpperCase().replace(/[-.]/g, "_")] = Z
        }
        return Q
    }
    fQB.createConstMap = Xv8
});
