var z51 = U((A3Z, M42) => {
    var W2A = d8();
    yR();
    U7();
    var P95 = M42.exports = W2A.pss = W2A.pss || {};
    P95.create = function(A) {
        if (arguments.length === 3) A = {
            md: arguments[0],
            mgf: arguments[1],
            saltLength: arguments[2]
        };
        var {
            md: Q,
            mgf: B
        } = A, G = Q.digestLength, Z = A.salt || null;
        if (typeof Z === "string") Z = W2A.util.createBuffer(Z);
        var Y;
        if ("saltLength" in A) Y = A.saltLength;
        else if (Z !== null) Y = Z.length();
        else throw Error("Salt length not specified or specific salt not given.");
        if (Z !== null && Z.length() !== Y) throw Error("Given salt length does not match length of given salt.");
        var J = A.prng || W2A.random,
            X = {};
        return X.encode = function(I, W) {
            var K, V = W - 1,
                H = Math.ceil(V / 8),
                D = I.digest().getBytes();
            if (H < G + Y + 2) throw Error("Message is too long to encrypt.");
            var F;
            if (Z === null) F = J.getBytesSync(Y);
            else F = Z.bytes();
            var E = new W2A.util.ByteBuffer;
            E.fillWithByte(0, 8), E.putBytes(D), E.putBytes(F), Q.start(), Q.update(E.getBytes());
            var z = Q.digest().getBytes(),
                $ = new W2A.util.ByteBuffer;
            $.fillWithByte(0, H - Y - G - 2), $.putByte(1), $.putBytes(F);
            var L = $.getBytes(),
                N = H - G - 1,
                M = B.generate(z, N),
                R = "";
            for (K = 0; K < N; K++) R += String.fromCharCode(L.charCodeAt(K) ^ M.charCodeAt(K));
            var j = 65280 >> 8 * H - V & 255;
            return R = String.fromCharCode(R.charCodeAt(0) & ~j) + R.substr(1), R + z + String.fromCharCode(188)
        }, X.verify = function(I, W, K) {
            var V, H = K - 1,
                D = Math.ceil(H / 8);
            if (W = W.substr(-D), D < G + Y + 2) throw Error("Inconsistent parameters to PSS signature verification.");
            if (W.charCodeAt(D - 1) !== 188) throw Error("Encoded message does not end in 0xBC.");
            var F = D - G - 1,
                E = W.substr(0, F),
                z = W.substr(F, G),
                $ = 65280 >> 8 * D - H & 255;
            if ((E.charCodeAt(0) & $) !== 0) throw Error("Bits beyond keysize not zero as expected.");
            var L = B.generate(z, F),
                N = "";
            for (V = 0; V < F; V++) N += String.fromCharCode(E.charCodeAt(V) ^ L.charCodeAt(V));
            N = String.fromCharCode(N.charCodeAt(0) & ~$) + N.substr(1);
            var M = D - G - Y - 2;
            for (V = 0; V < M; V++)
                if (N.charCodeAt(V) !== 0) throw Error("Leftmost octets not zero as expected");
            if (N.charCodeAt(M) !== 1) throw Error("Inconsistent PSS signature, 0x01 marker not found");
            var R = N.substr(-Y),
                j = new W2A.util.ByteBuffer;
            j.fillWithByte(0, 8), j.putBytes(I), j.putBytes(R), Q.start(), Q.update(j.getBytes());
            var P = Q.digest().getBytes();
            return z === P
        }, X
    }
});
