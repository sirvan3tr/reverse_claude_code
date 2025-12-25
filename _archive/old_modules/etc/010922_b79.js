var b79 = U((S67) => {
    var oN0 = v79();
    S67.mul = function(Q, B) {
        let G = new Uint8Array(Q.length + B.length - 1);
        for (let Z = 0; Z < Q.length; Z++)
            for (let Y = 0; Y < B.length; Y++) G[Z + Y] ^= oN0.mul(Q[Z], B[Y]);
        return G
    };
    S67.mod = function(Q, B) {
        let G = new Uint8Array(Q);
        while (G.length - B.length >= 0) {
            let Z = G[0];
            for (let J = 0; J < B.length; J++) G[J] ^= oN0.mul(B[J], Z);
            let Y = 0;
            while (Y < G.length && G[Y] === 0) Y++;
            G = G.slice(Y)
        }
        return G
    };
    S67.generateECPolynomial = function(Q) {
        let B = new Uint8Array([1]);
        for (let G = 0; G < Q; G++) B = S67.mul(B, new Uint8Array([1, oN0.exp(G)]));
        return B
    }
});
