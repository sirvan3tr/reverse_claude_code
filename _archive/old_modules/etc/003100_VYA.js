var VYA = U((ZZG, MtA) => {
    var {
        isUtf8: CXB
    } = LA("buffer"), {
        hasBlob: qr8
    } = Og(), Nr8 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];

    function Lr8(A) {
        return A >= 1000 && A <= 1014 && A !== 1004 && A !== 1005 && A !== 1006 || A >= 3000 && A <= 4999
    }

    function vc1(A) {
        let Q = A.length,
            B = 0;
        while (B < Q)
            if ((A[B] & 128) === 0) B++;
            else if ((A[B] & 224) === 192) {
            if (B + 1 === Q || (A[B + 1] & 192) !== 128 || (A[B] & 254) === 192) return !1;
            B += 2
        } else if ((A[B] & 240) === 224) {
            if (B + 2 >= Q || (A[B + 1] & 192) !== 128 || (A[B + 2] & 192) !== 128 || A[B] === 224 && (A[B + 1] & 224) === 128 || A[B] === 237 && (A[B + 1] & 224) === 160) return !1;
            B += 3
        } else if ((A[B] & 248) === 240) {
            if (B + 3 >= Q || (A[B + 1] & 192) !== 128 || (A[B + 2] & 192) !== 128 || (A[B + 3] & 192) !== 128 || A[B] === 240 && (A[B + 1] & 240) === 128 || A[B] === 244 && A[B + 1] > 143 || A[B] > 244) return !1;
            B += 4
        } else return !1;
        return !0
    }

    function Or8(A) {
        return qr8 && typeof A === "object" && typeof A.arrayBuffer === "function" && typeof A.type === "string" && typeof A.stream === "function" && (A[Symbol.toStringTag] === "Blob" || A[Symbol.toStringTag] === "File")
    }
    MtA.exports = {
        isBlob: Or8,
        isValidStatusCode: Lr8,
        isValidUTF8: vc1,
        tokenChars: Nr8
    };
    if (CXB) MtA.exports.isValidUTF8 = function(A) {
        return A.length < 24 ? vc1(A) : CXB(A)
    };
    else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
        let A = (() => {
            throw new Error("Cannot require module " + "utf-8-validate");
        })();
        MtA.exports.isValidUTF8 = function(Q) {
            return Q.length < 32 ? vc1(Q) : A(Q)
        }
    } catch (A) {}
});
