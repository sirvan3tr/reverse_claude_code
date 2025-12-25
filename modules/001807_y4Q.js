var y4Q = U((x4Q) => {
    Object.defineProperty(x4Q, "__esModule", {
        value: !0
    });

    function P4Q(A, Q, B) {
        let G = Q.match(/([a-z_]+)\.(.*)/i);
        if (G === null) A[Q] = B;
        else {
            let Z = A[G[1]];
            P4Q(Z, G[2], B)
        }
    }

    function q74(A, Q, B = {}) {
        return Array.isArray(Q) ? S4Q(A, Q, B) : N74(A, Q, B)
    }

    function S4Q(A, Q, B) {
        let G = Q.find((Z) => Z.name === A.name);
        if (G) {
            for (let [Z, Y] of Object.entries(B)) P4Q(G, Z, Y);
            return Q
        }
        return [...Q, A]
    }

    function N74(A, Q, B) {
        return (Z) => {
            let Y = Q(Z);
            if (A.allowExclusionByUser) {
                if (!Y.find((X) => X.name === A.name)) return Y
            }
            return S4Q(A, Y, B)
        }
    }
    x4Q.addOrUpdateIntegration = q74
});
