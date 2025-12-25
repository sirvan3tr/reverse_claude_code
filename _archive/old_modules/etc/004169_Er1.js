var Er1 = U((DNG, cMB) => {
    var {
        utf8Encode: DK3,
        utf8DecodeWithoutBOM: hMB
    } = l01(), {
        percentDecodeBytes: gMB,
        utf8PercentEncodeString: uMB,
        isURLEncodedPercentEncode: mMB
    } = i01();

    function dMB(A) {
        return A.codePointAt(0)
    }

    function FK3(A) {
        let Q = CK3(A, dMB("&")),
            B = [];
        for (let G of Q) {
            if (G.length === 0) continue;
            let Z, Y, J = G.indexOf(dMB("="));
            if (J >= 0) Z = G.slice(0, J), Y = G.slice(J + 1);
            else Z = G, Y = new Uint8Array(0);
            Z = pMB(Z, 43, 32), Y = pMB(Y, 43, 32);
            let X = hMB(gMB(Z)),
                I = hMB(gMB(Y));
            B.push([X, I])
        }
        return B
    }

    function EK3(A) {
        return FK3(DK3(A))
    }

    function zK3(A) {
        let Q = "";
        for (let [B, G] of A.entries()) {
            let Z = uMB(G[0], mMB, !0),
                Y = uMB(G[1], mMB, !0);
            if (B !== 0) Q += "&";
            Q += `${Z}=${Y}`
        }
        return Q
    }

    function CK3(A, Q) {
        let B = [],
            G = 0,
            Z = A.indexOf(Q);
        while (Z >= 0) B.push(A.slice(G, Z)), G = Z + 1, Z = A.indexOf(Q, G);
        if (G !== A.length) B.push(A.slice(G));
        return B
    }

    function pMB(A, Q, B) {
        let G = A.indexOf(Q);
        while (G >= 0) A[G] = B, G = A.indexOf(Q, G + 1);
        return A
    }
    cMB.exports = {
        parseUrlencodedString: EK3,
        serializeUrlencoded: zK3
    }
});
