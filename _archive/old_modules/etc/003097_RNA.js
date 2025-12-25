var RNA = U((QZG, NtA) => {
    var {
        EMPTY_BUFFER: Dr8
    } = Og(), Sc1 = Buffer[Symbol.species];

    function Fr8(A, Q) {
        if (A.length === 0) return Dr8;
        if (A.length === 1) return A[0];
        let B = Buffer.allocUnsafe(Q),
            G = 0;
        for (let Z = 0; Z < A.length; Z++) {
            let Y = A[Z];
            B.set(Y, G), G += Y.length
        }
        if (G < Q) return new Sc1(B.buffer, B.byteOffset, G);
        return B
    }

    function JXB(A, Q, B, G, Z) {
        for (let Y = 0; Y < Z; Y++) B[G + Y] = A[Y] ^ Q[Y & 3]
    }

    function XXB(A, Q) {
        for (let B = 0; B < A.length; B++) A[B] ^= Q[B & 3]
    }

    function Er8(A) {
        if (A.length === A.buffer.byteLength) return A.buffer;
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.length)
    }

    function xc1(A) {
        if (xc1.readOnly = !0, Buffer.isBuffer(A)) return A;
        let Q;
        if (A instanceof ArrayBuffer) Q = new Sc1(A);
        else if (ArrayBuffer.isView(A)) Q = new Sc1(A.buffer, A.byteOffset, A.byteLength);
        else Q = Buffer.from(A), xc1.readOnly = !1;
        return Q
    }
    NtA.exports = {
        concat: Fr8,
        mask: JXB,
        toArrayBuffer: Er8,
        toBuffer: xc1,
        unmask: XXB
    };
    if (!process.env.WS_NO_BUFFER_UTIL) try {
        let A = (() => {
            throw new Error("Cannot require module " + "bufferutil");
        })();
        NtA.exports.mask = function(Q, B, G, Z, Y) {
            if (Y < 48) JXB(Q, B, G, Z, Y);
            else A.mask(Q, B, G, Z, Y)
        }, NtA.exports.unmask = function(Q, B) {
            if (Q.length < 32) XXB(Q, B);
            else A.unmask(Q, B)
        }
    } catch (A) {}
});
