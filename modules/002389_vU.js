var vU = U((WAG, EhQ) => {
    var haA = LA("node:assert"),
        d58 = new TextEncoder,
        EwA = /^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/,
        p58 = /[\u000A\u000D\u0009\u0020]/,
        c58 = /[\u0009\u000A\u000C\u000D\u0020]/g,
        l58 = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;

    function i58(A) {
        haA(A.protocol === "data:");
        let Q = VhQ(A, !0);
        Q = Q.slice(5);
        let B = {
                position: 0
            },
            G = TGA(",", Q, B),
            Z = G.length;
        if (G = t58(G, !0, !0), B.position >= Q.length) return "failure";
        B.position++;
        let Y = Q.slice(Z + 1),
            J = HhQ(Y);
        if (/;(\u0020){0,}base64$/i.test(G)) {
            let I = FhQ(J);
            if (J = a58(I), J === "failure") return "failure";
            G = G.slice(0, -6), G = G.replace(/(\u0020)+$/, ""), G = G.slice(0, -1)
        }
        if (G.startsWith(";")) G = "text/plain" + G;
        let X = $f1(G);
        if (X === "failure") X = $f1("text/plain;charset=US-ASCII");
        return {
            mimeType: X,
            body: J
        }
    }

    function VhQ(A, Q = !1) {
        if (!Q) return A.href;
        let B = A.href,
            G = A.hash.length,
            Z = G === 0 ? B : B.substring(0, B.length - G);
        if (!G && B.endsWith("#")) return Z.slice(0, -1);
        return Z
    }

    function gaA(A, Q, B) {
        let G = "";
        while (B.position < Q.length && A(Q[B.position])) G += Q[B.position], B.position++;
        return G
    }

    function TGA(A, Q, B) {
        let G = Q.indexOf(A, B.position),
            Z = B.position;
        if (G === -1) return B.position = Q.length, Q.slice(Z);
        return B.position = G, Q.slice(Z, B.position)
    }

    function HhQ(A) {
        let Q = d58.encode(A);
        return n58(Q)
    }

    function WhQ(A) {
        return A >= 48 && A <= 57 || A >= 65 && A <= 70 || A >= 97 && A <= 102
    }

    function KhQ(A) {
        return A >= 48 && A <= 57 ? A - 48 : (A & 223) - 55
    }

    function n58(A) {
        let Q = A.length,
            B = new Uint8Array(Q),
            G = 0;
        for (let Z = 0; Z < Q; ++Z) {
            let Y = A[Z];
            if (Y !== 37) B[G++] = Y;
            else if (Y === 37 && !(WhQ(A[Z + 1]) && WhQ(A[Z + 2]))) B[G++] = 37;
            else B[G++] = KhQ(A[Z + 1]) << 4 | KhQ(A[Z + 2]), Z += 2
        }
        return Q === G ? B : B.subarray(0, G)
    }

    function $f1(A) {
        A = faA(A, !0, !0);
        let Q = {
                position: 0
            },
            B = TGA("/", A, Q);
        if (B.length === 0 || !EwA.test(B)) return "failure";
        if (Q.position > A.length) return "failure";
        Q.position++;
        let G = TGA(";", A, Q);
        if (G = faA(G, !1, !0), G.length === 0 || !EwA.test(G)) return "failure";
        let Z = B.toLowerCase(),
            Y = G.toLowerCase(),
            J = {
                type: Z,
                subtype: Y,
                parameters: new Map,
                essence: `${Z}/${Y}`
            };
        while (Q.position < A.length) {
            Q.position++, gaA((W) => p58.test(W), A, Q);
            let X = gaA((W) => W !== ";" && W !== "=", A, Q);
            if (X = X.toLowerCase(), Q.position < A.length) {
                if (A[Q.position] === ";") continue;
                Q.position++
            }
            if (Q.position > A.length) break;
            let I = null;
            if (A[Q.position] === '"') I = DhQ(A, Q, !0), TGA(";", A, Q);
            else if (I = TGA(";", A, Q), I = faA(I, !1, !0), I.length === 0) continue;
            if (X.length !== 0 && EwA.test(X) && (I.length === 0 || l58.test(I)) && !J.parameters.has(X)) J.parameters.set(X, I)
        }
        return J
    }

    function a58(A) {
        A = A.replace(c58, "");
        let Q = A.length;
        if (Q % 4 === 0) {
            if (A.charCodeAt(Q - 1) === 61) {
                if (--Q, A.charCodeAt(Q - 1) === 61) --Q
            }
        }
        if (Q % 4 === 1) return "failure";
        if (/[^+/0-9A-Za-z]/.test(A.length === Q ? A : A.substring(0, Q))) return "failure";
        let B = Buffer.from(A, "base64");
        return new Uint8Array(B.buffer, B.byteOffset, B.byteLength)
    }

    function DhQ(A, Q, B) {
        let G = Q.position,
            Z = "";
        haA(A[Q.position] === '"'), Q.position++;
        while (!0) {
            if (Z += gaA((J) => J !== '"' && J !== "\\", A, Q), Q.position >= A.length) break;
            let Y = A[Q.position];
            if (Q.position++, Y === "\\") {
                if (Q.position >= A.length) {
                    Z += "\\";
                    break
                }
                Z += A[Q.position], Q.position++
            } else {
                haA(Y === '"');
                break
            }
        }
        if (B) return Z;
        return A.slice(G, Q.position)
    }

    function o58(A) {
        haA(A !== "failure");
        let {
            parameters: Q,
            essence: B
        } = A, G = B;
        for (let [Z, Y] of Q.entries()) {
            if (G += ";", G += Z, G += "=", !EwA.test(Y)) Y = Y.replace(/(\\|")/g, "\\$1"), Y = '"' + Y, Y += '"';
            G += Y
        }
        return G
    }

    function r58(A) {
        return A === 13 || A === 10 || A === 9 || A === 32
    }

    function faA(A, Q = !0, B = !0) {
        return Uf1(A, Q, B, r58)
    }

    function s58(A) {
        return A === 13 || A === 10 || A === 9 || A === 12 || A === 32
    }

    function t58(A, Q = !0, B = !0) {
        return Uf1(A, Q, B, s58)
    }

    function Uf1(A, Q, B, G) {
        let Z = 0,
            Y = A.length - 1;
        if (Q)
            while (Z < A.length && G(A.charCodeAt(Z))) Z++;
        if (B)
            while (Y > 0 && G(A.charCodeAt(Y))) Y--;
        return Z === 0 && Y === A.length - 1 ? A : A.slice(Z, Y + 1)
    }

    function FhQ(A) {
        let Q = A.length;
        if (65535 > Q) return String.fromCharCode.apply(null, A);
        let B = "",
            G = 0,
            Z = 65535;
        while (G < Q) {
            if (G + Z > Q) Z = Q - G;
            B += String.fromCharCode.apply(null, A.subarray(G, G += Z))
        }
        return B
    }

    function e58(A) {
        switch (A.essence) {
            case "application/ecmascript":
            case "application/javascript":
            case "application/x-ecmascript":
            case "application/x-javascript":
            case "text/ecmascript":
            case "text/javascript":
            case "text/javascript1.0":
            case "text/javascript1.1":
            case "text/javascript1.2":
            case "text/javascript1.3":
            case "text/javascript1.4":
            case "text/javascript1.5":
            case "text/jscript":
            case "text/livescript":
            case "text/x-ecmascript":
            case "text/x-javascript":
                return "text/javascript";
            case "application/json":
            case "text/json":
                return "application/json";
            case "image/svg+xml":
                return "image/svg+xml";
            case "text/xml":
            case "application/xml":
                return "application/xml"
        }
        if (A.subtype.endsWith("+json")) return "application/json";
        if (A.subtype.endsWith("+xml")) return "application/xml";
        return ""
    }
    EhQ.exports = {
        dataURLProcessor: i58,
        URLSerializer: VhQ,
        collectASequenceOfCodePoints: gaA,
        collectASequenceOfCodePointsFast: TGA,
        stringPercentDecode: HhQ,
        parseMIMEType: $f1,
        collectAnHTTPQuotedString: DhQ,
        serializeAMimeType: o58,
        removeChars: Uf1,
        removeHTTPWhitespace: faA,
        minimizeSupportedMimeType: e58,
        HTTP_TOKEN_CODEPOINTS: EwA,
        isomorphicDecode: FhQ
    }
});
