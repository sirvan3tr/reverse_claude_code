var Tp9 = () => ({
        contents: new ArrayBuffer(0)
    }),
    Pp9 = (A) => Sp9.encode(A),
    Sp9, Sd0 = (A) => new Uint8Array(A),
    xd0 = (A) => new Uint8Array(A.buffer, A.byteOffset, A.byteLength),
    xp9 = (A, Q) => A.slice(0, Q),
    yp9 = (A, {
        contents: Q,
        length: B
    }, G) => {
        let Z = kd0() ? kp9(Q, G) : vp9(Q, G);
        return new Uint8Array(Z).set(A, B), Z
    },
    vp9 = (A, Q) => {
        if (Q <= A.byteLength) return A;
        let B = new ArrayBuffer(vd0(Q));
        return new Uint8Array(B).set(new Uint8Array(A), 0), B
    },
    kp9 = (A, Q) => {
        if (Q <= A.maxByteLength) return A.resize(Q), A;
        let B = new ArrayBuffer(Q, {
            maxByteLength: vd0(Q)
        });
        return new Uint8Array(B).set(new Uint8Array(A), 0), B
    },
    vd0 = (A) => yd0 ** Math.ceil(Math.log(A) / Math.log(yd0)),
    yd0 = 2,
    bp9 = ({
        contents: A,
        length: Q
    }) => kd0() ? A : A.slice(0, Q),
    kd0 = () => ("resize" in ArrayBuffer.prototype),
    fp9;
