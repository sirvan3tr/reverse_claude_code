var UL0 = U((ItY, EG9) => {
    var i87 = CL0(),
        n87 = $L0();

    function FG9(A, Q, B) {
        let G = A * Q;
        if (B !== 8) G = Math.ceil(G / (8 / B));
        return G
    }
    var JFA = EG9.exports = function(A, Q) {
        let {
            width: B,
            height: G,
            interlace: Z,
            bpp: Y,
            depth: J
        } = A;
        if (this.read = Q.read, this.write = Q.write, this.complete = Q.complete, this._imageIndex = 0, this._images = [], Z) {
            let X = i87.getImagePasses(B, G);
            for (let I = 0; I < X.length; I++) this._images.push({
                byteWidth: FG9(X[I].width, Y, J),
                height: X[I].height,
                lineIndex: 0
            })
        } else this._images.push({
            byteWidth: FG9(B, Y, J),
            height: G,
            lineIndex: 0
        });
        if (J === 8) this._xComparison = Y;
        else if (J === 16) this._xComparison = Y * 2;
        else this._xComparison = 1
    };
    JFA.prototype.start = function() {
        this.read(this._images[this._imageIndex].byteWidth + 1, this._reverseFilterLine.bind(this))
    };
    JFA.prototype._unFilterType1 = function(A, Q, B) {
        let G = this._xComparison,
            Z = G - 1;
        for (let Y = 0; Y < B; Y++) {
            let J = A[1 + Y],
                X = Y > Z ? Q[Y - G] : 0;
            Q[Y] = J + X
        }
    };
    JFA.prototype._unFilterType2 = function(A, Q, B) {
        let G = this._lastLine;
        for (let Z = 0; Z < B; Z++) {
            let Y = A[1 + Z],
                J = G ? G[Z] : 0;
            Q[Z] = Y + J
        }
    };
    JFA.prototype._unFilterType3 = function(A, Q, B) {
        let G = this._xComparison,
            Z = G - 1,
            Y = this._lastLine;
        for (let J = 0; J < B; J++) {
            let X = A[1 + J],
                I = Y ? Y[J] : 0,
                W = J > Z ? Q[J - G] : 0,
                K = Math.floor((W + I) / 2);
            Q[J] = X + K
        }
    };
    JFA.prototype._unFilterType4 = function(A, Q, B) {
        let G = this._xComparison,
            Z = G - 1,
            Y = this._lastLine;
        for (let J = 0; J < B; J++) {
            let X = A[1 + J],
                I = Y ? Y[J] : 0,
                W = J > Z ? Q[J - G] : 0,
                K = J > Z && Y ? Y[J - G] : 0,
                V = n87(W, I, K);
            Q[J] = X + V
        }
    };
    JFA.prototype._reverseFilterLine = function(A) {
        let Q = A[0],
            B, G = this._images[this._imageIndex],
            Z = G.byteWidth;
        if (Q === 0) B = A.slice(1, Z + 1);
        else switch (B = Buffer.alloc(Z), Q) {
            case 1:
                this._unFilterType1(A, B, Z);
                break;
            case 2:
                this._unFilterType2(A, B, Z);
                break;
            case 3:
                this._unFilterType3(A, B, Z);
                break;
            case 4:
                this._unFilterType4(A, B, Z);
                break;
            default:
                throw Error("Unrecognised filter type - " + Q)
        }
        if (this.write(B), G.lineIndex++, G.lineIndex >= G.height) this._lastLine = null, this._imageIndex++, G = this._images[this._imageIndex];
        else this._lastLine = B;
        if (G) this.read(G.byteWidth + 1, this._reverseFilterLine.bind(this));
        else this._lastLine = null, this.complete()
    }
});
