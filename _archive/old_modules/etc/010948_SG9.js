var SG9 = U((CtY, PG9) => {
    var TG9 = $L0();

    function D37(A, Q, B, G, Z) {
        for (let Y = 0; Y < B; Y++) G[Z + Y] = A[Q + Y]
    }

    function F37(A, Q, B) {
        let G = 0,
            Z = Q + B;
        for (let Y = Q; Y < Z; Y++) G += Math.abs(A[Y]);
        return G
    }

    function E37(A, Q, B, G, Z, Y) {
        for (let J = 0; J < B; J++) {
            let X = J >= Y ? A[Q + J - Y] : 0,
                I = A[Q + J] - X;
            G[Z + J] = I
        }
    }

    function z37(A, Q, B, G) {
        let Z = 0;
        for (let Y = 0; Y < B; Y++) {
            let J = Y >= G ? A[Q + Y - G] : 0,
                X = A[Q + Y] - J;
            Z += Math.abs(X)
        }
        return Z
    }

    function C37(A, Q, B, G, Z) {
        for (let Y = 0; Y < B; Y++) {
            let J = Q > 0 ? A[Q + Y - B] : 0,
                X = A[Q + Y] - J;
            G[Z + Y] = X
        }
    }

    function $37(A, Q, B) {
        let G = 0,
            Z = Q + B;
        for (let Y = Q; Y < Z; Y++) {
            let J = Q > 0 ? A[Y - B] : 0,
                X = A[Y] - J;
            G += Math.abs(X)
        }
        return G
    }

    function U37(A, Q, B, G, Z, Y) {
        for (let J = 0; J < B; J++) {
            let X = J >= Y ? A[Q + J - Y] : 0,
                I = Q > 0 ? A[Q + J - B] : 0,
                W = A[Q + J] - (X + I >> 1);
            G[Z + J] = W
        }
    }

    function w37(A, Q, B, G) {
        let Z = 0;
        for (let Y = 0; Y < B; Y++) {
            let J = Y >= G ? A[Q + Y - G] : 0,
                X = Q > 0 ? A[Q + Y - B] : 0,
                I = A[Q + Y] - (J + X >> 1);
            Z += Math.abs(I)
        }
        return Z
    }

    function q37(A, Q, B, G, Z, Y) {
        for (let J = 0; J < B; J++) {
            let X = J >= Y ? A[Q + J - Y] : 0,
                I = Q > 0 ? A[Q + J - B] : 0,
                W = Q > 0 && J >= Y ? A[Q + J - (B + Y)] : 0,
                K = A[Q + J] - TG9(X, I, W);
            G[Z + J] = K
        }
    }

    function N37(A, Q, B, G) {
        let Z = 0;
        for (let Y = 0; Y < B; Y++) {
            let J = Y >= G ? A[Q + Y - G] : 0,
                X = Q > 0 ? A[Q + Y - B] : 0,
                I = Q > 0 && Y >= G ? A[Q + Y - (B + G)] : 0,
                W = A[Q + Y] - TG9(J, X, I);
            Z += Math.abs(W)
        }
        return Z
    }
    var L37 = {
            0: D37,
            1: E37,
            2: C37,
            3: U37,
            4: q37
        },
        O37 = {
            0: F37,
            1: z37,
            2: $37,
            3: w37,
            4: N37
        };
    PG9.exports = function(A, Q, B, G, Z) {
        let Y;
        if (!("filterType" in G) || G.filterType === -1) Y = [0, 1, 2, 3, 4];
        else if (typeof G.filterType === "number") Y = [G.filterType];
        else throw Error("unrecognised filter types");
        if (G.bitDepth === 16) Z *= 2;
        let J = Q * Z,
            X = 0,
            I = 0,
            W = Buffer.alloc((J + 1) * B),
            K = Y[0];
        for (let V = 0; V < B; V++) {
            if (Y.length > 1) {
                let H = 1 / 0;
                for (let D = 0; D < Y.length; D++) {
                    let F = O37[Y[D]](A, I, J, Z);
                    if (F < H) K = Y[D], H = F
                }
            }
            W[X] = K, X++, L37[K](A, I, J, W, X, Z), X += J, I += J
        }
        return W
    }
});
