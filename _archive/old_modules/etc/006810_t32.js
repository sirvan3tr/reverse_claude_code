var t32 = U((r32) => {
    Object.defineProperty(r32, "__esModule", {
        value: !0
    });
    r32.AbstractMessageBuffer = void 0;
    var _35 = 13,
        j35 = 10,
        T35 = `\r
`;
    class o32 {
        constructor(A = "utf-8") {
            this._encoding = A, this._chunks = [], this._totalLength = 0
        }
        get encoding() {
            return this._encoding
        }
        append(A) {
            let Q = typeof A === "string" ? this.fromString(A, this._encoding) : A;
            this._chunks.push(Q), this._totalLength += Q.byteLength
        }
        tryReadHeaders(A = !1) {
            if (this._chunks.length === 0) return;
            let Q = 0,
                B = 0,
                G = 0,
                Z = 0;
            A: while (B < this._chunks.length) {
                let I = this._chunks[B];
                G = 0;
                Q: while (G < I.length) {
                    switch (I[G]) {
                        case _35:
                            switch (Q) {
                                case 0:
                                    Q = 1;
                                    break;
                                case 2:
                                    Q = 3;
                                    break;
                                default:
                                    Q = 0
                            }
                            break;
                        case j35:
                            switch (Q) {
                                case 1:
                                    Q = 2;
                                    break;
                                case 3:
                                    Q = 4, G++;
                                    break A;
                                default:
                                    Q = 0
                            }
                            break;
                        default:
                            Q = 0
                    }
                    G++
                }
                Z += I.byteLength, B++
            }
            if (Q !== 4) return;
            let Y = this._read(Z + G),
                J = new Map,
                X = this.toString(Y, "ascii").split(T35);
            if (X.length < 2) return J;
            for (let I = 0; I < X.length - 2; I++) {
                let W = X[I],
                    K = W.indexOf(":");
                if (K === -1) throw Error(`Message header must separate key and value using ':'
${W}`);
                let V = W.substr(0, K),
                    H = W.substr(K + 1).trim();
                J.set(A ? V.toLowerCase() : V, H)
            }
            return J
        }
        tryReadBody(A) {
            if (this._totalLength < A) return;
            return this._read(A)
        }
        get numberOfBytes() {
            return this._totalLength
        }
        _read(A) {
            if (A === 0) return this.emptyBuffer();
            if (A > this._totalLength) throw Error("Cannot read so many bytes!");
            if (this._chunks[0].byteLength === A) {
                let Z = this._chunks[0];
                return this._chunks.shift(), this._totalLength -= A, this.asNative(Z)
            }
            if (this._chunks[0].byteLength > A) {
                let Z = this._chunks[0],
                    Y = this.asNative(Z, A);
                return this._chunks[0] = Z.slice(A), this._totalLength -= A, Y
            }
            let Q = this.allocNative(A),
                B = 0,
                G = 0;
            while (A > 0) {
                let Z = this._chunks[G];
                if (Z.byteLength > A) {
                    let Y = Z.slice(0, A);
                    Q.set(Y, B), B += A, this._chunks[G] = Z.slice(A), this._totalLength -= A, A -= A
                } else Q.set(Z, B), B += Z.byteLength, this._chunks.shift(), this._totalLength -= Z.byteLength, A -= Z.byteLength
            }
            return Q
        }
    }
    r32.AbstractMessageBuffer = o32
});
