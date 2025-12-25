var ihQ = U((EAG, lhQ) => {
    var {
        isUSVString: mhQ,
        bufferToLowerCasedHeaderName: WG8
    } = N3(), {
        utf8DecodeBytes: KG8
    } = KN(), {
        HTTP_TOKEN_CODEPOINTS: VG8,
        isomorphicDecode: dhQ
    } = vU(), {
        isFileLike: HG8
    } = Nf1(), {
        makeEntry: DG8
    } = UwA(), caA = LA("node:assert"), {
        File: FG8
    } = LA("node:buffer"), EG8 = globalThis.File ?? FG8, zG8 = Buffer.from('form-data; name="'), phQ = Buffer.from("; filename"), CG8 = Buffer.from("--"), $G8 = Buffer.from(`--\r
`);

    function UG8(A) {
        for (let Q = 0; Q < A.length; ++Q)
            if ((A.charCodeAt(Q) & -128) !== 0) return !1;
        return !0
    }

    function wG8(A) {
        let Q = A.length;
        if (Q < 27 || Q > 70) return !1;
        for (let B = 0; B < Q; ++B) {
            let G = A.charCodeAt(B);
            if (!(G >= 48 && G <= 57 || G >= 65 && G <= 90 || G >= 97 && G <= 122 || G === 39 || G === 45 || G === 95)) return !1
        }
        return !0
    }

    function qG8(A, Q) {
        caA(Q !== "failure" && Q.essence === "multipart/form-data");
        let B = Q.parameters.get("boundary");
        if (B === void 0) return "failure";
        let G = Buffer.from(`--${B}`, "utf8"),
            Z = [],
            Y = {
                position: 0
            };
        while (A[Y.position] === 13 && A[Y.position + 1] === 10) Y.position += 2;
        let J = A.length;
        while (A[J - 1] === 10 && A[J - 2] === 13) J -= 2;
        if (J !== A.length) A = A.subarray(0, J);
        while (!0) {
            if (A.subarray(Y.position, Y.position + G.length).equals(G)) Y.position += G.length;
            else return "failure";
            if (Y.position === A.length - 2 && laA(A, CG8, Y) || Y.position === A.length - 4 && laA(A, $G8, Y)) return Z;
            if (A[Y.position] !== 13 || A[Y.position + 1] !== 10) return "failure";
            Y.position += 2;
            let X = NG8(A, Y);
            if (X === "failure") return "failure";
            let {
                name: I,
                filename: W,
                contentType: K,
                encoding: V
            } = X;
            Y.position += 2;
            let H;
            {
                let F = A.indexOf(G.subarray(2), Y.position);
                if (F === -1) return "failure";
                if (H = A.subarray(Y.position, F - 4), Y.position += H.length, V === "base64") H = Buffer.from(H.toString(), "base64")
            }
            if (A[Y.position] !== 13 || A[Y.position + 1] !== 10) return "failure";
            else Y.position += 2;
            let D;
            if (W !== null) {
                if (K ??= "text/plain", !UG8(K)) K = "";
                D = new EG8([H], W, {
                    type: K
                })
            } else D = KG8(Buffer.from(H));
            caA(mhQ(I)), caA(typeof D === "string" && mhQ(D) || HG8(D)), Z.push(DG8(I, D, W))
        }
    }

    function NG8(A, Q) {
        let B = null,
            G = null,
            Z = null,
            Y = null;
        while (!0) {
            if (A[Q.position] === 13 && A[Q.position + 1] === 10) {
                if (B === null) return "failure";
                return {
                    name: B,
                    filename: G,
                    contentType: Z,
                    encoding: Y
                }
            }
            let J = xGA((X) => X !== 10 && X !== 13 && X !== 58, A, Q);
            if (J = Of1(J, !0, !0, (X) => X === 9 || X === 32), !VG8.test(J.toString())) return "failure";
            if (A[Q.position] !== 58) return "failure";
            switch (Q.position++, xGA((X) => X === 32 || X === 9, A, Q), WG8(J)) {
                case "content-disposition": {
                    if (B = G = null, !laA(A, zG8, Q)) return "failure";
                    if (Q.position += 17, B = chQ(A, Q), B === null) return "failure";
                    if (laA(A, phQ, Q)) {
                        let X = Q.position + phQ.length;
                        if (A[X] === 42) Q.position += 1, X += 1;
                        if (A[X] !== 61 || A[X + 1] !== 34) return "failure";
                        if (Q.position += 12, G = chQ(A, Q), G === null) return "failure"
                    }
                    break
                }
                case "content-type": {
                    let X = xGA((I) => I !== 10 && I !== 13, A, Q);
                    X = Of1(X, !1, !0, (I) => I === 9 || I === 32), Z = dhQ(X);
                    break
                }
                case "content-transfer-encoding": {
                    let X = xGA((I) => I !== 10 && I !== 13, A, Q);
                    X = Of1(X, !1, !0, (I) => I === 9 || I === 32), Y = dhQ(X);
                    break
                }
                default:
                    xGA((X) => X !== 10 && X !== 13, A, Q)
            }
            if (A[Q.position] !== 13 && A[Q.position + 1] !== 10) return "failure";
            else Q.position += 2
        }
    }

    function chQ(A, Q) {
        caA(A[Q.position - 1] === 34);
        let B = xGA((G) => G !== 10 && G !== 13 && G !== 34, A, Q);
        if (A[Q.position] !== 34) return null;
        else Q.position++;
        return B = new TextDecoder().decode(B).replace(/%0A/ig, `
`).replace(/%0D/ig, "\r").replace(/%22/g, '"'), B
    }

    function xGA(A, Q, B) {
        let G = B.position;
        while (G < Q.length && A(Q[G])) ++G;
        return Q.subarray(B.position, B.position = G)
    }

    function Of1(A, Q, B, G) {
        let Z = 0,
            Y = A.length - 1;
        if (Q)
            while (Z < A.length && G(A[Z])) Z++;
        if (B)
            while (Y > 0 && G(A[Y])) Y--;
        return Z === 0 && Y === A.length - 1 ? A : A.subarray(Z, Y + 1)
    }

    function laA(A, Q, B) {
        if (A.length < Q.length) return !1;
        for (let G = 0; G < Q.length; G++)
            if (Q[G] !== A[B.position + G]) return !1;
        return !0
    }
    lhQ.exports = {
        multipartFormDataParser: qG8,
        validateBoundary: wG8
    }
});
