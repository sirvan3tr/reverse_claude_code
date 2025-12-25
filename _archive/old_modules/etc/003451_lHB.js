var lHB = U((RKG, cHB) => {
    var leA = Vi1();

    function J03() {
        let A = {},
            Q = Object.keys(leA);
        for (let B = Q.length, G = 0; G < B; G++) A[Q[G]] = {
            distance: -1,
            parent: null
        };
        return A
    }

    function X03(A) {
        let Q = J03(),
            B = [A];
        Q[A].distance = 0;
        while (B.length) {
            let G = B.pop(),
                Z = Object.keys(leA[G]);
            for (let Y = Z.length, J = 0; J < Y; J++) {
                let X = Z[J],
                    I = Q[X];
                if (I.distance === -1) I.distance = Q[G].distance + 1, I.parent = G, B.unshift(X)
            }
        }
        return Q
    }

    function I03(A, Q) {
        return function(B) {
            return Q(A(B))
        }
    }

    function W03(A, Q) {
        let B = [Q[A].parent, A],
            G = leA[Q[A].parent][A],
            Z = Q[A].parent;
        while (Q[Z].parent) B.unshift(Q[Z].parent), G = I03(leA[Q[Z].parent][Z], G), Z = Q[Z].parent;
        return G.conversion = B, G
    }
    cHB.exports = function(A) {
        let Q = X03(A),
            B = {},
            G = Object.keys(Q);
        for (let Z = G.length, Y = 0; Y < Z; Y++) {
            let J = G[Y];
            if (Q[J].parent === null) continue;
            B[J] = W03(J, Q)
        }
        return B
    }
});
