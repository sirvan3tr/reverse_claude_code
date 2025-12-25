var CQ1 = U((XLG, ujB) => {
    var FQ1 = kv().Buffer,
        bjB = vjB(),
        EQ1 = 128,
        fjB = 0,
        UF3 = 32,
        wF3 = 16,
        qF3 = 2,
        hjB = wF3 | UF3 | fjB << 6,
        zQ1 = qF3 | fjB << 6;

    function NF3(A) {
        return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function gjB(A) {
        if (FQ1.isBuffer(A)) return A;
        else if (typeof A === "string") return FQ1.from(A, "base64");
        throw TypeError("ECDSA signature must be a Base64 string or a Buffer")
    }

    function LF3(A, Q) {
        A = gjB(A);
        var B = bjB(Q),
            G = B + 1,
            Z = A.length,
            Y = 0;
        if (A[Y++] !== hjB) throw Error('Could not find expected "seq"');
        var J = A[Y++];
        if (J === (EQ1 | 1)) J = A[Y++];
        if (Z - Y < J) throw Error('"seq" specified length of "' + J + '", only "' + (Z - Y) + '" remaining');
        if (A[Y++] !== zQ1) throw Error('Could not find expected "int" for "r"');
        var X = A[Y++];
        if (Z - Y - 2 < X) throw Error('"r" specified length of "' + X + '", only "' + (Z - Y - 2) + '" available');
        if (G < X) throw Error('"r" specified length of "' + X + '", max of "' + G + '" is acceptable');
        var I = Y;
        if (Y += X, A[Y++] !== zQ1) throw Error('Could not find expected "int" for "s"');
        var W = A[Y++];
        if (Z - Y !== W) throw Error('"s" specified length of "' + W + '", expected "' + (Z - Y) + '"');
        if (G < W) throw Error('"s" specified length of "' + W + '", max of "' + G + '" is acceptable');
        var K = Y;
        if (Y += W, Y !== Z) throw Error('Expected to consume entire buffer, but "' + (Z - Y) + '" bytes remain');
        var V = B - X,
            H = B - W,
            D = FQ1.allocUnsafe(V + X + H + W);
        for (Y = 0; Y < V; ++Y) D[Y] = 0;
        A.copy(D, Y, I + Math.max(-V, 0), I + X), Y = B;
        for (var F = Y; Y < F + H; ++Y) D[Y] = 0;
        return A.copy(D, Y, K + Math.max(-H, 0), K + W), D = D.toString("base64"), D = NF3(D), D
    }

    function kjB(A, Q, B) {
        var G = 0;
        while (Q + G < B && A[Q + G] === 0) ++G;
        var Z = A[Q + G] >= EQ1;
        if (Z) --G;
        return G
    }

    function OF3(A, Q) {
        A = gjB(A);
        var B = bjB(Q),
            G = A.length;
        if (G !== B * 2) throw TypeError('"' + Q + '" signatures must be "' + B * 2 + '" bytes, saw "' + G + '"');
        var Z = kjB(A, 0, B),
            Y = kjB(A, B, A.length),
            J = B - Z,
            X = B - Y,
            I = 2 + J + 1 + 1 + X,
            W = I < EQ1,
            K = FQ1.allocUnsafe((W ? 2 : 3) + I),
            V = 0;
        if (K[V++] = hjB, W) K[V++] = I;
        else K[V++] = EQ1 | 1, K[V++] = I & 255;
        if (K[V++] = zQ1, K[V++] = J, Z < 0) K[V++] = 0, V += A.copy(K, V, 0, B);
        else V += A.copy(K, V, Z, B);
        if (K[V++] = zQ1, K[V++] = X, Y < 0) K[V++] = 0, A.copy(K, V, B);
        else A.copy(K, V, B + Y);
        return K
    }
    ujB.exports = {
        derToJose: LF3,
        joseToDer: OF3
    }
});
