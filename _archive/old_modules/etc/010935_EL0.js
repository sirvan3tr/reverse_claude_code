var EL0 = U((u87) => {
    var PH1 = qs(),
        KL0 = LH1(),
        M87 = N79(),
        R87 = O79(),
        _87 = R79(),
        j87 = _79(),
        DL0 = y79(),
        FL0 = aN0(),
        T87 = g79(),
        TH1 = l79(),
        P87 = n79(),
        S87 = Ls(),
        VL0 = KG9();

    function x87(A, Q) {
        let B = A.size,
            G = j87.getPositions(Q);
        for (let Z = 0; Z < G.length; Z++) {
            let Y = G[Z][0],
                J = G[Z][1];
            for (let X = -1; X <= 7; X++) {
                if (Y + X <= -1 || B <= Y + X) continue;
                for (let I = -1; I <= 7; I++) {
                    if (J + I <= -1 || B <= J + I) continue;
                    if (X >= 0 && X <= 6 && (I === 0 || I === 6) || I >= 0 && I <= 6 && (X === 0 || X === 6) || X >= 2 && X <= 4 && I >= 2 && I <= 4) A.set(Y + X, J + I, !0, !0);
                    else A.set(Y + X, J + I, !1, !0)
                }
            }
        }
    }

    function y87(A) {
        let Q = A.size;
        for (let B = 8; B < Q - 8; B++) {
            let G = B % 2 === 0;
            A.set(B, 6, G, !0), A.set(6, B, G, !0)
        }
    }

    function v87(A, Q) {
        let B = _87.getPositions(Q);
        for (let G = 0; G < B.length; G++) {
            let Z = B[G][0],
                Y = B[G][1];
            for (let J = -2; J <= 2; J++)
                for (let X = -2; X <= 2; X++)
                    if (J === -2 || J === 2 || X === -2 || X === 2 || J === 0 && X === 0) A.set(Z + J, Y + X, !0, !0);
                    else A.set(Z + J, Y + X, !1, !0)
        }
    }

    function k87(A, Q) {
        let B = A.size,
            G = TH1.getEncodedBits(Q),
            Z, Y, J;
        for (let X = 0; X < 18; X++) Z = Math.floor(X / 3), Y = X % 3 + B - 8 - 3, J = (G >> X & 1) === 1, A.set(Z, Y, J, !0), A.set(Y, Z, J, !0)
    }

    function HL0(A, Q, B) {
        let G = A.size,
            Z = P87.getEncodedBits(Q, B),
            Y, J;
        for (Y = 0; Y < 15; Y++) {
            if (J = (Z >> Y & 1) === 1, Y < 6) A.set(Y, 8, J, !0);
            else if (Y < 8) A.set(Y + 1, 8, J, !0);
            else A.set(G - 15 + Y, 8, J, !0);
            if (Y < 8) A.set(8, G - Y - 1, J, !0);
            else if (Y < 9) A.set(8, 15 - Y - 1 + 1, J, !0);
            else A.set(8, 15 - Y - 1, J, !0)
        }
        A.set(G - 8, 8, 1, !0)
    }

    function b87(A, Q) {
        let B = A.size,
            G = -1,
            Z = B - 1,
            Y = 7,
            J = 0;
        for (let X = B - 1; X > 0; X -= 2) {
            if (X === 6) X--;
            while (!0) {
                for (let I = 0; I < 2; I++)
                    if (!A.isReserved(Z, X - I)) {
                        let W = !1;
                        if (J < Q.length) W = (Q[J] >>> Y & 1) === 1;
                        if (A.set(Z, X - I, W), Y--, Y === -1) J++, Y = 7
                    } if (Z += G, Z < 0 || B <= Z) {
                    Z -= G, G = -G;
                    break
                }
            }
        }
    }

    function f87(A, Q, B) {
        let G = new M87;
        B.forEach(function(I) {
            G.put(I.mode.bit, 4), G.put(I.getLength(), S87.getCharCountIndicator(I.mode, A)), I.write(G)
        });
        let Z = PH1.getSymbolTotalCodewords(A),
            Y = FL0.getTotalCodewordsCount(A, Q),
            J = (Z - Y) * 8;
        if (G.getLengthInBits() + 4 <= J) G.put(0, 4);
        while (G.getLengthInBits() % 8 !== 0) G.putBit(0);
        let X = (J - G.getLengthInBits()) / 8;
        for (let I = 0; I < X; I++) G.put(I % 2 ? 17 : 236, 8);
        return h87(G, A, Q)
    }

    function h87(A, Q, B) {
        let G = PH1.getSymbolTotalCodewords(Q),
            Z = FL0.getTotalCodewordsCount(Q, B),
            Y = G - Z,
            J = FL0.getBlocksCount(Q, B),
            X = G % J,
            I = J - X,
            W = Math.floor(G / J),
            K = Math.floor(Y / J),
            V = K + 1,
            H = W - K,
            D = new T87(H),
            F = 0,
            E = Array(J),
            z = Array(J),
            $ = 0,
            L = new Uint8Array(A.buffer);
        for (let P = 0; P < J; P++) {
            let b = P < I ? K : V;
            E[P] = L.slice(F, F + b), z[P] = D.encode(E[P]), F += b, $ = Math.max($, b)
        }
        let N = new Uint8Array(G),
            M = 0,
            R, j;
        for (R = 0; R < $; R++)
            for (j = 0; j < J; j++)
                if (R < E[j].length) N[M++] = E[j][R];
        for (R = 0; R < H; R++)
            for (j = 0; j < J; j++) N[M++] = z[j][R];
        return N
    }

    function g87(A, Q, B, G) {
        let Z;
        if (Array.isArray(A)) Z = VL0.fromArray(A);
        else if (typeof A === "string") {
            let W = Q;
            if (!W) {
                let K = VL0.rawSplit(A);
                W = TH1.getBestVersionForData(K, B)
            }
            Z = VL0.fromString(A, W || 40)
        } else throw Error("Invalid data");
        let Y = TH1.getBestVersionForData(Z, B);
        if (!Y) throw Error("The amount of data is too big to be stored in a QR Code");
        if (!Q) Q = Y;
        else if (Q < Y) throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + Y + `.
`);
        let J = f87(Q, B, Z),
            X = PH1.getSymbolSize(Q),
            I = new R87(X);
        if (x87(I, Q), y87(I), v87(I, Q), HL0(I, B, 0), Q >= 7) k87(I, Q);
        if (b87(I, J), isNaN(G)) G = DL0.getBestMask(I, HL0.bind(null, I, B));
        return DL0.applyMask(G, I), HL0(I, B, G), {
            modules: I,
            version: Q,
            errorCorrectionLevel: B,
            maskPattern: G,
            segments: Z
        }
    }
    u87.create = function(Q, B) {
        if (typeof Q > "u" || Q === "") throw Error("No input text");
        let G = KL0.M,
            Z, Y;
        if (typeof B < "u") {
            if (G = KL0.from(B.errorCorrectionLevel, KL0.M), Z = TH1.from(B.version), Y = DL0.from(B.maskPattern), B.toSJISFunc) PH1.setToSJISFunction(B.toSJISFunc)
        }
        return g87(Q, Z, G, Y)
    }
});
