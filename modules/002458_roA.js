var roA = U((N1G, TcQ) => {
    var {
        maxUnsigned16Bit: kV8
    } = Y1A(), Xg1, YqA = null, XZA = 16386;
    try {
        Xg1 = LA("node:crypto")
    } catch {
        Xg1 = {
            randomFillSync: function(Q, B, G) {
                for (let Z = 0; Z < Q.length; ++Z) Q[Z] = Math.random() * 255 | 0;
                return Q
            }
        }
    }

    function bV8() {
        if (XZA === 16386) XZA = 0, Xg1.randomFillSync(YqA ??= Buffer.allocUnsafe(16386), 0, 16386);
        return [YqA[XZA++], YqA[XZA++], YqA[XZA++], YqA[XZA++]]
    }
    class jcQ {
        constructor(A) {
            this.frameData = A
        }
        createFrame(A) {
            let Q = this.frameData,
                B = bV8(),
                G = Q?.byteLength ?? 0,
                Z = G,
                Y = 6;
            if (G > kV8) Y += 8, Z = 127;
            else if (G > 125) Y += 2, Z = 126;
            let J = Buffer.allocUnsafe(G + Y);
            J[0] = J[1] = 0, J[0] |= 128, J[0] = (J[0] & 240) + A; /*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> */
            if (J[Y - 4] = B[0], J[Y - 3] = B[1], J[Y - 2] = B[2], J[Y - 1] = B[3], J[1] = Z, Z === 126) J.writeUInt16BE(G, 2);
            else if (Z === 127) J[2] = J[3] = 0, J.writeUIntBE(G, 4, 6);
            J[1] |= 128;
            for (let X = 0; X < G; ++X) J[Y + X] = Q[X] ^ B[X & 3];
            return J
        }
    }
    TcQ.exports = {
        WebsocketFrameSend: jcQ
    }
});
